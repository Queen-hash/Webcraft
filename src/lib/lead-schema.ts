import { services } from "@/data/services"

export const PRIVACY_POLICY_VERSION = "2027-01-01"
export const TERMS_VERSION = "2026-12-13"

export const TIMELINE_OPTIONS = ["asap", "1-2-weeks", "1-month", "flexible"] as const
export type Timeline = (typeof TIMELINE_OPTIONS)[number]

export const TIMELINE_LABELS: Record<Timeline, string> = {
  asap: "Secepatnya",
  "1-2-weeks": "1-2 Minggu",
  "1-month": "1 Bulan",
  flexible: "Fleksibel",
}

export interface LeadDraft {
  serviceId: string
  name: string
  email: string
  phone: string
  company: string
  description: string
  timeline: Timeline
  consent: boolean
  /** Optional client-generated key used to prevent duplicate submissions. */
  requestId?: string
  /** Honeypot. Real visitors never fill this. */
  website: string
}

export type LeadErrors = Partial<Record<keyof LeadDraft, string>>

export type ValidationResult =
  | { ok: true; value: LeadDraft }
  | { ok: false; errors: LeadErrors }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_CHARS_PATTERN = /^[+()\d\s-]+$/
const REQUEST_ID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : ""
}

export function validateLead(payload: unknown): ValidationResult {
  const data =
    payload && typeof payload === "object" ? (payload as Record<string, unknown>) : {}

  const value: LeadDraft = {
    serviceId: asString(data.serviceId),
    name: asString(data.name),
    email: asString(data.email).toLowerCase(),
    phone: asString(data.phone),
    company: asString(data.company),
    description: asString(data.description),
    timeline: asString(data.timeline) as Timeline,
    consent: data.consent === true,
    requestId: asString(data.requestId) || undefined,
    website: asString(data.website),
  }

  const errors: LeadErrors = {}

  if (!services.some((service) => service.id === value.serviceId)) {
    errors.serviceId = "Layanan tidak dikenali."
  }
  if (value.name.length < 2 || value.name.length > 100) {
    errors.name = "Nama harus 2 sampai 100 karakter."
  }
  if (!EMAIL_PATTERN.test(value.email) || value.email.length > 160) {
    errors.email = "Alamat email tidak valid."
  }
  const phoneDigits = value.phone.replace(/\D/g, "")
  if (
    !PHONE_CHARS_PATTERN.test(value.phone) ||
    phoneDigits.length < 8 ||
    phoneDigits.length > 15
  ) {
    errors.phone = "Nomor WhatsApp tidak valid."
  }
  if (value.company.length > 120) {
    errors.company = "Nama perusahaan maksimal 120 karakter."
  }
  if (value.description.length < 10 || value.description.length > 2000) {
    errors.description = "Deskripsi kebutuhan harus 10 sampai 2000 karakter."
  }
  if (!TIMELINE_OPTIONS.includes(value.timeline)) {
    errors.timeline = "Timeline tidak dikenali."
  }
  if (!value.consent) {
    errors.consent = "Persetujuan pemrosesan data wajib dicentang."
  }
  if (value.requestId && !REQUEST_ID_PATTERN.test(value.requestId)) {
    errors.requestId = "ID permintaan tidak valid."
  }

  return Object.keys(errors).length === 0
    ? { ok: true, value }
    : { ok: false, errors }
}
