import { appendFile, mkdir } from "node:fs/promises"
import { join } from "node:path"
import type { LeadDraft } from "@/lib/lead-schema"

export type { LeadDraft, LeadErrors, Timeline } from "@/lib/lead-schema"

export interface LeadRecord extends Omit<LeadDraft, "website"> {
  id: string
  createdAt: string
  source: "order-form"
}

export interface SaveResult {
  stored: boolean
  channel: "webhook" | "file" | "none"
}

const WEBHOOK_TIMEOUT_MS = 5000

async function forwardToWebhook(record: LeadRecord): Promise<boolean> {
  const url = process.env.LEADS_WEBHOOK_URL
  if (!url) return false

  const headers: Record<string, string> = { "Content-Type": "application/json" }
  if (process.env.LEADS_WEBHOOK_SECRET) {
    headers.Authorization = `Bearer ${process.env.LEADS_WEBHOOK_SECRET}`
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(record),
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
      cache: "no-store",
    })
    return response.ok
  } catch {
    return false
  }
}

async function appendToFile(record: LeadRecord): Promise<boolean> {
  // A serverless filesystem is ephemeral, so writing there would report success
  // while silently losing the lead. Only use the file sink where it persists.
  const serverless = Boolean(
    process.env.VERCEL ||
      process.env.AWS_LAMBDA_FUNCTION_NAME ||
      process.env.NETLIFY ||
      process.env.CF_PAGES
  )
  if (serverless && !process.env.LEADS_DATA_DIR) return false

  try {
    const directory = process.env.LEADS_DATA_DIR || join(process.cwd(), ".data")
    await mkdir(directory, { recursive: true })
    await appendFile(
      join(directory, "leads.jsonl"),
      `${JSON.stringify(record)}\n`,
      "utf8"
    )
    return true
  } catch {
    return false
  }
}

/**
 * Persists a lead in the first sink that responds. The webhook is the durable
 * production path (serverless filesystems are ephemeral); the JSONL file keeps
 * local and self-hosted setups working without extra infrastructure.
 */
export async function saveLead(record: LeadRecord): Promise<SaveResult> {
  if (await forwardToWebhook(record)) {
    return { stored: true, channel: "webhook" }
  }
  if (await appendToFile(record)) {
    return { stored: true, channel: "file" }
  }
  return { stored: false, channel: "none" }
}
