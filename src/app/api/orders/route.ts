import { randomUUID } from "node:crypto"
import { NextResponse } from "next/server"
import { validateLead } from "@/lib/lead-schema"
import { saveLead, type LeadRecord } from "@/lib/leads"

const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS_PER_WINDOW = 6
const MAX_TRACKED_CLIENTS = 5000

type Bucket = { count: number; resetAt: number }

// In-memory and per-instance: enough to blunt a single abusive client on one
// server, not a global quota. Put a shared limiter in front if you scale out.
const requests = new Map<string, Bucket>()

function isRateLimited(clientId: string): boolean {
  const now = Date.now()
  const bucket = requests.get(clientId)

  if (!bucket || bucket.resetAt <= now) {
    requests.set(clientId, { count: 1, resetAt: now + WINDOW_MS })
    return false
  }

  bucket.count += 1

  if (requests.size > MAX_TRACKED_CLIENTS) {
    for (const [key, value] of requests) {
      if (value.resetAt <= now) requests.delete(key)
    }
  }

  return bucket.count > MAX_REQUESTS_PER_WINDOW
}

function clientIdFrom(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim()
    if (first) return first
  }
  return request.headers.get("x-real-ip") ?? "unknown"
}

export async function POST(request: Request) {
  if (isRateLimited(clientIdFrom(request))) {
    return NextResponse.json(
      {
        ok: false,
        error: "rate_limited",
        message: "Terlalu banyak percobaan. Coba lagi beberapa menit lagi.",
      },
      { status: 429 }
    )
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 })
  }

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

  const record: LeadRecord = {
    serviceId: parsed.value.serviceId,
    name: parsed.value.name,
    email: parsed.value.email,
    phone: parsed.value.phone,
    company: parsed.value.company,
    description: parsed.value.description,
    timeline: parsed.value.timeline,
    consent: parsed.value.consent,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    source: "order-form",
  }

  const result = await saveLead(record)

  // Log identifiers only. Names, emails, and phone numbers stay out of logs.
  console.info(
    `[orders] lead=${record.id} service=${record.serviceId} stored=${result.stored} channel=${result.channel}`
  )

  if (!result.stored) {
    return NextResponse.json(
      {
        ok: false,
        error: "storage_unavailable",
        message: "Penyimpanan otomatis belum tersedia.",
      },
      { status: 503 }
    )
  }

  return NextResponse.json(
    { ok: true, id: record.id, channel: result.channel },
    { status: 201 }
  )
}

export async function GET() {
  return NextResponse.json(
    { ok: false, error: "method_not_allowed" },
    { status: 405, headers: { Allow: "POST" } }
  )
}
