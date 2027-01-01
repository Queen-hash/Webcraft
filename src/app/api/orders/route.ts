import { randomUUID } from "node:crypto"
import { NextResponse } from "next/server"
import {
  PRIVACY_POLICY_VERSION,
  TERMS_VERSION,
  validateLead,
} from "@/lib/lead-schema"
import { saveLead, type LeadRecord } from "@/lib/leads"
import { claimRequest, releaseRequest } from "@/lib/idempotency"
import { sendLeadNotifications } from "@/lib/notify"
import { checkRateLimit } from "@/lib/rate-limit"

function clientIdFrom(request: Request): string {
  const headers = request.headers
  const platformIp =
    headers.get("x-nf-client-connection-ip") ?? headers.get("x-real-ip")
  if (platformIp?.trim()) return platformIp.trim()

  const forwarded = headers.get("x-forwarded-for")
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim()
    if (first) return first
  }
  return "unknown"
}

const MAX_BODY_BYTES = 32 * 1024

function payloadTooLargeResponse() {
  return NextResponse.json(
    {
      ok: false,
      error: "payload_too_large",
      message: "Ukuran permintaan melebihi batas maksimal.",
    },
    { status: 413 }
  )
}

async function readJsonWithLimit(
  request: Request,
  limitBytes: number
): Promise<{ ok: true; value: unknown } | { ok: false; reason: "too_large" | "invalid_json" }> {
  const contentLength = request.headers.get("content-length")
  if (contentLength) {
    const declared = Number(contentLength)
    if (Number.isFinite(declared) && declared > limitBytes) {
      return { ok: false, reason: "too_large" }
    }
  }

  if (!request.body) {
    return { ok: false, reason: "invalid_json" }
  }

  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let total = 0

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      if (!value) continue
      total += value.byteLength
      if (total > limitBytes) {
        await reader.cancel()
        return { ok: false, reason: "too_large" }
      }
      chunks.push(value)
    }
  } catch {
    return { ok: false, reason: "invalid_json" }
  }

  const combined = new Uint8Array(total)
  let offset = 0
  for (const chunk of chunks) {
    combined.set(chunk, offset)
    offset += chunk.byteLength
  }

  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(combined)
    return { ok: true, value: JSON.parse(text) }
  } catch {
    return { ok: false, reason: "invalid_json" }
  }
}

export async function POST(request: Request) {
  const rateLimit = await checkRateLimit(clientIdFrom(request))
  if (rateLimit.limited) {
    return NextResponse.json(
      {
        ok: false,
        error: "rate_limited",
        message: "Terlalu banyak percobaan. Coba lagi beberapa menit lagi.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfterSeconds) },
      }
    )
  }

  const body = await readJsonWithLimit(request, MAX_BODY_BYTES)
  if (!body.ok) {
    if (body.reason === "too_large") return payloadTooLargeResponse()
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 })
  }
  const payload = body.value

  const parsed = validateLead(payload)
  if (!parsed.ok) {
    return NextResponse.json(
      { ok: false, error: "validation", errors: parsed.errors },
      { status: 422 }
    )
  }

  // Honeypot: answer like a success so bots do not learn the field exists.
  if (parsed.value.website.length > 0) {
    return NextResponse.json({ ok: true, id: "ignored" }, { status: 201 })
  }

  const leadId = randomUUID()
  const clientRequestId = parsed.value.requestId
  const requestId = clientRequestId ?? leadId
  let claimedRequest = false

  if (clientRequestId) {
    const claim = await claimRequest(clientRequestId, leadId)
    if (!claim.claimed) {
      return NextResponse.json(
        { ok: true, id: claim.existingLeadId, duplicate: true },
        { status: 200 }
      )
    }
    claimedRequest = true
  }

  const now = new Date().toISOString()
  const record: LeadRecord = {
    serviceId: parsed.value.serviceId,
    name: parsed.value.name,
    email: parsed.value.email,
    phone: parsed.value.phone,
    company: parsed.value.company,
    description: parsed.value.description,
    timeline: parsed.value.timeline,
    consent: parsed.value.consent,
    consentAt: now,
    privacyVersion: PRIVACY_POLICY_VERSION,
    termsVersion: TERMS_VERSION,
    requestId,
    id: leadId,
    createdAt: now,
    source: "order-form",
  }

  const result = await saveLead(record)
  const notifications = await sendLeadNotifications(record)
  const accepted = result.stored || notifications.ownerNotified

  if (!accepted) {
    if (claimedRequest) await releaseRequest(requestId, leadId)
    console.warn(`[orders] lead=${record.id} not delivered: storage and email unavailable`)
    return NextResponse.json(
      {
        ok: false,
        error: "storage_unavailable",
        message: "Penyimpanan otomatis belum tersedia.",
      },
      { status: 503 }
    )
  }

  const channel = result.stored ? result.channel : "email"

  // Log identifiers only. Names, emails, and phone numbers stay out of logs.
  console.info(
    `[orders] lead=${record.id} service=${record.serviceId} stored=${result.stored} channel=${channel} ownerNotified=${notifications.ownerNotified} userNotified=${notifications.userNotified}`
  )

  return NextResponse.json(
    {
      ok: true,
      id: record.id,
      channel,
      notificationSent: notifications.userNotified,
    },
    { status: 201 }
  )
}

export async function GET() {
  return NextResponse.json(
    { ok: false, error: "method_not_allowed" },
    { status: 405, headers: { Allow: "POST" } }
  )
}
