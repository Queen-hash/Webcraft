import { randomUUID } from "node:crypto"
import { readFileSync } from "node:fs"
import { expect, test } from "@playwright/test"

function validLead() {
  return {
    serviceId: "landing-page",
    name: "Test Lead",
    email: "test@example.com",
    phone: "081234567890",
    company: "",
    description: "Permintaan uji otomatis untuk endpoint pesanan.",
    timeline: "asap",
    consent: true,
    website: "",
  }
}

function clientIp(suffix: number) {
  return { "x-forwarded-for": `10.99.0.${suffix}` }
}

test("GET is rejected with 405 and an Allow header", async ({ request }) => {
  const response = await request.get("/api/orders", {
    headers: clientIp(1),
  })

  expect(response.status()).toBe(405)
  expect(response.headers()["allow"]).toContain("POST")
})

test("invalid payload is rejected with 422", async ({ request }) => {
  const response = await request.post("/api/orders", {
    data: { name: "A" },
    headers: clientIp(2),
  })

  expect(response.status()).toBe(422)
  const body = await response.json()
  expect(body.ok).toBe(false)
  expect(body.errors).toBeTruthy()
})

test("honeypot submissions are accepted and ignored", async ({ request }) => {
  const response = await request.post("/api/orders", {
    data: { ...validLead(), website: "bot" },
    headers: clientIp(3),
  })

  expect(response.status()).toBe(201)
  expect(await response.json()).toEqual({ ok: true, id: "ignored" })
})

test("valid lead is stored", async ({ request }) => {
  const response = await request.post("/api/orders", {
    data: validLead(),
    headers: clientIp(4),
  })

  expect(response.status()).toBe(201)
  const body = await response.json()
  expect(body.ok).toBe(true)
  expect(["file", "webhook"]).toContain(body.channel)
})

test("repeated attempts from one client are rate limited", async ({ request }) => {
  const headers = clientIp(5)
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const response = await request.post("/api/orders", {
      data: { name: "A" },
      headers,
    })
    expect(response.status()).toBe(422)
  }

  const blocked = await request.post("/api/orders", {
    data: { name: "A" },
    headers,
  })
  expect(blocked.status()).toBe(429)
  expect(blocked.headers()["retry-after"]).toMatch(/^\d+$/)
})

test("duplicate requestId returns the stored lead without storing again", async ({ request }) => {
  const requestId = randomUUID()
  const headers = clientIp(6)

  const first = await request.post("/api/orders", {
    data: { ...validLead(), requestId },
    headers,
  })
  expect(first.status()).toBe(201)
  const firstBody = await first.json()

  const second = await request.post("/api/orders", {
    data: { ...validLead(), requestId },
    headers,
  })
  expect(second.status()).toBe(200)
  expect(await second.json()).toMatchObject({
    ok: true,
    duplicate: true,
    id: firstBody.id,
  })
})

test("stored lead includes consent proof and request id", async ({ request }) => {
  const requestId = randomUUID()
  const response = await request.post("/api/orders", {
    data: { ...validLead(), requestId },
    headers: clientIp(7),
  })
  expect(response.status()).toBe(201)
  const { id } = await response.json()

  const lines = readFileSync(".data/test/leads.jsonl", "utf8")
    .trim()
    .split("\n")
    .filter(Boolean)
  const record = lines
    .map((line) => JSON.parse(line) as Record<string, unknown>)
    .find((entry) => entry.id === id)

  expect(record).toBeTruthy()
  expect(record?.requestId).toBe(requestId)
  expect(record?.privacyVersion).toBe("2027-01-01")
  expect(record?.termsVersion).toBe("2026-12-13")
  expect(typeof record?.consentAt).toBe("string")
  expect(Number.isNaN(Date.parse(String(record?.consentAt)))).toBe(false)
})

test("oversized request body is rejected with 413", async ({ request }) => {
  const response = await request.post("/api/orders", {
    data: { ...validLead(), description: "a".repeat(40 * 1024) },
    headers: clientIp(8),
  })

  expect(response.status()).toBe(413)
  const body = await response.json()
  expect(body.ok).toBe(false)
  expect(body.error).toBe("payload_too_large")
})

test("phone with letters or predictable requestId is rejected with 422", async ({
  request,
}) => {
  const badPhone = await request.post("/api/orders", {
    data: { ...validLead(), phone: "abc12345678xyz" },
    headers: clientIp(9),
  })
  expect(badPhone.status()).toBe(422)
  expect((await badPhone.json()).errors?.phone).toBeTruthy()

  const badRequestId = await request.post("/api/orders", {
    data: { ...validLead(), requestId: "test-1234" },
    headers: clientIp(10),
  })
  expect(badRequestId.status()).toBe(422)
  expect((await badRequestId.json()).errors?.requestId).toBeTruthy()
})
