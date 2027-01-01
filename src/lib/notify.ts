import { services } from "@/data/services"
import { TIMELINE_LABELS } from "@/lib/lead-schema"
import type { LeadRecord } from "@/lib/leads"
import { siteConfig } from "@/lib/site"
import { formatRupiah } from "@/lib/utils"

export interface NotificationResult {
  configured: boolean
  ownerNotified: boolean
  userNotified: boolean
}

const EMAIL_TIMEOUT_MS = 5000
const RESEND_ENDPOINT = "https://api.resend.com/emails"

function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim()
}

async function sendEmail(
  kind: "owner" | "user",
  leadId: string,
  to: string[],
  subject: string,
  text: string
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  const from = process.env.LEADS_FROM_EMAIL?.trim()
  if (!apiKey || !from || to.length === 0) return false

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to, subject: singleLine(subject), text }),
      signal: AbortSignal.timeout(EMAIL_TIMEOUT_MS),
      cache: "no-store",
    })

    if (!response.ok) {
      console.warn(`[orders] email failed lead=${leadId} kind=${kind} status=${response.status}`)
      return false
    }
    return true
  } catch (error) {
    console.warn(
      `[orders] email failed lead=${leadId} kind=${kind} reason=${
        error instanceof Error ? error.name : "unknown"
      }`
    )
    return false
  }
}

function ownerRecipients(): string[] {
  const configured = process.env.LEADS_NOTIFY_EMAIL?.trim() || siteConfig.email
  return configured
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean)
}

export async function sendLeadNotifications(record: LeadRecord): Promise<NotificationResult> {
  const configured = Boolean(
    process.env.RESEND_API_KEY?.trim() && process.env.LEADS_FROM_EMAIL?.trim()
  )
  if (!configured) {
    return { configured: false, ownerNotified: false, userNotified: false }
  }

  const service = services.find((item) => item.id === record.serviceId)
  const serviceName = service?.name ?? record.serviceId
  const priceLabel = service
    ? `${service.startsFrom ? "Mulai dari " : ""}${formatRupiah(service.price)}`
    : "-"
  const timelineLabel = TIMELINE_LABELS[record.timeline]
  const ownerText = [
    "Permintaan penawaran baru masuk dari situs WebCraft.",
    "",
    `Referensi: ${record.id}`,
    `Waktu masuk: ${record.createdAt}`,
    `Layanan: ${serviceName}`,
    `Harga paket: ${priceLabel}`,
    `Timeline: ${timelineLabel}`,
    "",
    `Nama: ${record.name}`,
    `Email: ${record.email}`,
    `WhatsApp: ${record.phone}`,
    `Perusahaan: ${record.company || "-"}`,
    "",
    "Deskripsi kebutuhan:",
    record.description,
    "",
    "Bukti persetujuan:",
    `- Waktu persetujuan: ${record.consentAt}`,
    `- Versi kebijakan privasi: ${record.privacyVersion}`,
    `- Versi syarat dan ketentuan: ${record.termsVersion}`,
  ].join("\n")

  const userText = [
    "Halo,",
    "",
    "Terima kasih. Permintaan penawaran Anda sudah kami terima.",
    "",
    `Nomor referensi: ${record.id}`,
    `Layanan: ${serviceName}`,
    `Timeline: ${timelineLabel}`,
    "",
    `Kami akan menghubungi Anda lewat WhatsApp pada hari kerja, maksimal 1x24 jam.`,
    `Jika ingin melanjutkan sekarang, hubungi kami di https://wa.me/${siteConfig.whatsapp} atau ${siteConfig.email}.`,
    "",
    "WebCraft",
    siteConfig.url,
  ].join("\n")

  const [ownerNotified, userNotified] = await Promise.all([
    sendEmail(
      "owner",
      record.id,
      ownerRecipients(),
      `Permintaan penawaran baru: ${record.name} (${serviceName})`,
      ownerText
    ),
    sendEmail(
      "user",
      record.id,
      [record.email],
      `Permintaan penawaran Anda sudah diterima (${record.id.slice(0, 8)})`,
      userText
    ),
  ])

  return { configured: true, ownerNotified, userNotified }
}
