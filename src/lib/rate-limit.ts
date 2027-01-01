import { createHash, createHmac } from "node:crypto"

export type RateLimitResult = { limited: boolean; retryAfterSeconds: number }

const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS_PER_WINDOW = 6
const MAX_TRACKED_CLIENTS = 5000

type Bucket = { count: number; resetAt: number }

const localBuckets = new Map<string, Bucket>()

function pruneLocalBuckets(now: number) {
  for (const [key, value] of localBuckets) {
    if (value.resetAt <= now) localBuckets.delete(key)
  }
  while (localBuckets.size >= MAX_TRACKED_CLIENTS) {
    const oldestKey = localBuckets.keys().next().value
    if (oldestKey === undefined) break
    localBuckets.delete(oldestKey)
  }
}

function checkLocal(clientKey: string): RateLimitResult {
  const now = Date.now()
  const bucket = localBuckets.get(clientKey)

  if (!bucket || bucket.resetAt <= now) {
    if (localBuckets.size >= MAX_TRACKED_CLIENTS) pruneLocalBuckets(now)
    localBuckets.set(clientKey, { count: 1, resetAt: now + WINDOW_MS })
    return { limited: false, retryAfterSeconds: 0 }
  }

  bucket.count += 1

  return {
    limited: bucket.count > MAX_REQUESTS_PER_WINDOW,
    retryAfterSeconds: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
  }
}

// Optional shared limiter for multi-instance deployments. Uses the Upstash
// Redis REST protocol; any compatible endpoint with INCR/EXPIRE works.
async function checkShared(clientKey: string): Promise<RateLimitResult | null> {
  const baseUrl = process.env.UPSTASH_REDIS_REST_URL?.trim().replace(/\/+$/, "")
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim()
  if (!baseUrl || !token) return null

  const windowBucket = Math.floor(Date.now() / WINDOW_MS)
  const key = `ratelimit:orders:${windowBucket}:${clientKey}`
  const retryAfterSeconds = Math.max(
    1,
    Math.ceil(((windowBucket + 1) * WINDOW_MS - Date.now()) / 1000)
  )

  const response = await fetch(`${baseUrl}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify([
      ["INCR", key],
      ["EXPIRE", key, String(Math.ceil((WINDOW_MS * 2) / 1000))],
    ]),
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  })

  if (!response.ok) {
    throw new Error(`shared limiter returned ${response.status}`)
  }

  const payload = (await response.json()) as Array<{ result?: unknown; error?: string }>
  const count = Number(payload?.[0]?.result)
  if (!Number.isFinite(count)) {
    throw new Error("shared limiter returned an invalid count")
  }

  return { limited: count > MAX_REQUESTS_PER_WINDOW, retryAfterSeconds }
}

export async function checkRateLimit(clientId: string): Promise<RateLimitResult> {
  // Hash the identifier (with HMAC when a server secret is available) so raw
  // IP addresses are not stored in the shared store.
  const secret =
    process.env.RATE_LIMIT_HASH_SECRET?.trim() ||
    process.env.LEADS_WEBHOOK_SECRET?.trim() ||
    process.env.UPSTASH_REDIS_REST_TOKEN?.trim()
  const clientKey = secret
    ? createHmac("sha256", secret).update(clientId).digest("hex").slice(0, 32)
    : createHash("sha256").update(clientId).digest("hex").slice(0, 32)

  try {
    const shared = await checkShared(clientKey)
    if (shared) return shared
  } catch (error) {
    console.warn(
      `[rate-limit] shared limiter unavailable, using local fallback: ${
        error instanceof Error ? error.message : "unknown error"
      }`
    )
  }

  return checkLocal(clientKey)
}
