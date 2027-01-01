const IDEMPOTENCY_TTL_MS = 15 * 60 * 1000
const IDEMPOTENCY_TTL_SECONDS = 15 * 60
const MAX_LOCAL_ENTRIES = 5000

type IdempotencyEntry = { leadId: string; expiresAt: number }

export type ClaimResult =
  | { claimed: true }
  | { claimed: false; existingLeadId: string }

const localEntries = new Map<string, IdempotencyEntry>()

function pruneLocal(now: number) {
  for (const [key, entry] of localEntries) {
    if (entry.expiresAt <= now) localEntries.delete(key)
  }
}

function claimLocal(requestId: string, leadId: string): ClaimResult {
  const now = Date.now()
  const existing = localEntries.get(requestId)
  if (existing && existing.expiresAt > now) {
    return { claimed: false, existingLeadId: existing.leadId }
  }

  if (localEntries.size > MAX_LOCAL_ENTRIES) pruneLocal(now)
  if (localEntries.size > MAX_LOCAL_ENTRIES) localEntries.clear()

  localEntries.set(requestId, { leadId, expiresAt: now + IDEMPOTENCY_TTL_MS })
  return { claimed: true }
}

function releaseLocal(requestId: string, leadId: string) {
  const existing = localEntries.get(requestId)
  if (existing?.leadId === leadId) localEntries.delete(requestId)
}

function sharedConfig(): { baseUrl: string; token: string } | null {
  const baseUrl = process.env.UPSTASH_REDIS_REST_URL?.trim().replace(/\/+$/, "")
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim()
  if (!baseUrl || !token) return null
  return { baseUrl, token }
}

async function redisCommand(
  config: { baseUrl: string; token: string },
  command: string[]
): Promise<unknown> {
  const response = await fetch(config.baseUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  })

  if (!response.ok) {
    throw new Error(`redis returned ${response.status}`)
  }

  const payload = (await response.json()) as { result?: unknown; error?: string }
  if (payload.error) throw new Error(payload.error)
  return payload.result
}

async function claimShared(
  requestId: string,
  leadId: string
): Promise<ClaimResult | null> {
  const config = sharedConfig()
  if (!config) return null

  try {
    const key = `idempotency:orders:${requestId}`
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const result = await redisCommand(config, [
        "SET",
        key,
        leadId,
        "EX",
        String(IDEMPOTENCY_TTL_SECONDS),
        "NX",
      ])
      if (result === "OK") return { claimed: true }

      const existing = await redisCommand(config, ["GET", key])
      if (typeof existing === "string" && existing.length > 0) {
        return { claimed: false, existingLeadId: existing }
      }
    }
    throw new Error("claim did not succeed")
  } catch (error) {
    console.warn(
      `[idempotency] shared store unavailable, using local fallback: ${
        error instanceof Error ? error.message : "unknown error"
      }`
    )
    return null
  }
}

export async function claimRequest(requestId: string, leadId: string): Promise<ClaimResult> {
  const shared = await claimShared(requestId, leadId)
  if (shared) return shared
  return claimLocal(requestId, leadId)
}

export async function releaseRequest(requestId: string, leadId: string): Promise<void> {
  releaseLocal(requestId, leadId)

  const config = sharedConfig()
  if (!config) return

  try {
    const key = `idempotency:orders:${requestId}`
    // Atomic compare-and-delete so a concurrent request cannot lose its claim.
    await redisCommand(config, [
      "EVAL",
      "if redis.call('get', KEYS[1]) == ARGV[1] then return redis.call('del', KEYS[1]) else return 0 end",
      "1",
      key,
      leadId,
    ])
  } catch (error) {
    console.warn(
      `[idempotency] failed to release claim: ${
        error instanceof Error ? error.message : "unknown error"
      }`
    )
  }
}
