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
