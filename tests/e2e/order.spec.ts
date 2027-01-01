import { expect, test, type Page } from "@playwright/test"

async function fillValidForm(page: Page) {
  await page.locator("#name").fill("Budi Santoso")
  await page.locator("#email").fill("budi@contoh.com")
  await page.locator("#phone").fill("081234567890")
  await page.locator("#company").fill("Toko Budi")
  await page
    .locator("#description")
    .fill("Butuh website company profile untuk bisnis retail saya.")
}

async function disableNativeValidation(page: Page) {
  await page
    .locator("form")
    .evaluate((form) => form.setAttribute("novalidate", ""))
}

test("invalid email shows an error without calling the API", async ({ page }) => {
  let apiCalls = 0
  await page.route("**/api/orders", async (route) => {
    apiCalls += 1
    await route.fulfill({
      status: 201,
      contentType: "application/json",
      body: JSON.stringify({ ok: true, id: "test" }),
    })
  })

  await page.goto("/order")
  await fillValidForm(page)
  await page.locator("#email").fill("bukan-email")
  await disableNativeValidation(page)
  await page.getByRole("button", { name: /Kirim Permintaan via WhatsApp/ }).click()

  await expect(page.locator("form").getByRole("alert")).toContainText(
    "Alamat email tidak valid"
  )
  expect(apiCalls).toBe(0)
})

test("consent is required before sending", async ({ page }) => {
  let apiCalls = 0
  await page.route("**/api/orders", async (route) => {
    apiCalls += 1
    await route.fulfill({
      status: 201,
      contentType: "application/json",
      body: JSON.stringify({ ok: true, id: "test" }),
    })
  })

  await page.goto("/order")
  await fillValidForm(page)
  await disableNativeValidation(page)
  await page.getByRole("button", { name: /Kirim Permintaan via WhatsApp/ }).click()

  await expect(page.locator("form").getByRole("alert")).toContainText(
    "Persetujuan pemrosesan data wajib dicentang"
  )
  expect(apiCalls).toBe(0)
})

test("valid submit stores the lead, then opens WhatsApp", async ({ page }) => {
  const captured: { value: Record<string, unknown> | null } = { value: null }

  await page.route("**/api/orders", async (route) => {
    captured.value = route.request().postDataJSON() as Record<string, unknown>
    await route.fulfill({
      status: 201,
      contentType: "application/json",
      body: JSON.stringify({ ok: true, id: "test-id", channel: "file" }),
    })
  })

  await page.addInitScript(() => {
    const scope = window as unknown as { __opened: string[] }
    scope.__opened = []
    window.open = ((url?: string | URL) => {
      scope.__opened.push(String(url))
      return null
    }) as typeof window.open
  })

  await page.goto("/order")
  await fillValidForm(page)
  await page.locator("#consent").check()
  await page.getByRole("button", { name: /Kirim Permintaan via WhatsApp/ }).click()

  await expect(page.getByText("Permintaan tersimpan.")).toBeVisible()
  await expect(
    page.getByRole("button", { name: /Permintaan terkirim/ })
  ).toBeVisible()

  expect(captured.value).not.toBeNull()
  expect(captured.value?.name).toBe("Budi Santoso")
  expect(captured.value?.email).toBe("budi@contoh.com")
  expect(captured.value?.consent).toBe(true)

  const opened = await page.evaluate(
    () => (window as unknown as { __opened: string[] }).__opened
  )
  expect(opened).toHaveLength(1)
  expect(opened[0]).toContain("https://wa.me/6285926512865")
})

test("valid submit sends the readable timeline label", async ({ page }) => {
  await page.route("**/api/orders", async (route) => {
    await route.fulfill({
      status: 201,
      contentType: "application/json",
      body: JSON.stringify({ ok: true, id: "test-id", channel: "file" }),
    })
  })

  await page.addInitScript(() => {
    const scope = window as unknown as { __opened: string[] }
    scope.__opened = []
    window.open = ((url?: string | URL) => {
      scope.__opened.push(String(url))
      return null
    }) as typeof window.open
  })

  await page.goto("/order")
  await fillValidForm(page)
  await page.locator("#consent").check()
  await page.locator("#timeline").click()
  await page.getByRole("option", { name: "1-2 Minggu" }).click()
  await page.getByRole("button", { name: /Kirim Permintaan via WhatsApp/ }).click()

  await expect(page.getByText("Permintaan tersimpan.")).toBeVisible()
  const opened = await page.evaluate(
    () => (window as unknown as { __opened: string[] }).__opened
  )
  expect(opened).toHaveLength(1)
  const message = new URL(opened[0]).searchParams.get("text") ?? ""
  expect(message).toContain("Timeline: 1-2 Minggu")
  expect(message).not.toContain("Timeline: 1-2-weeks")
})

test("saved order cannot be submitted twice", async ({ page }) => {
  let apiCalls = 0
  await page.route("**/api/orders", async (route) => {
    apiCalls += 1
    await route.fulfill({
      status: 201,
      contentType: "application/json",
      body: JSON.stringify({ ok: true, id: "test-id", channel: "file" }),
    })
  })

  await page.addInitScript(() => {
    const scope = window as unknown as { __opened: string[] }
    scope.__opened = []
    window.open = ((url?: string | URL) => {
      scope.__opened.push(String(url))
      return null
    }) as typeof window.open
  })

  await page.goto("/order")
  await fillValidForm(page)
  await page.locator("#consent").check()
  await page.getByRole("button", { name: /Kirim Permintaan via WhatsApp/ }).click()

  await expect(page.getByText("Permintaan tersimpan.")).toBeVisible()
  const button = page.getByRole("button", { name: /Permintaan terkirim/ })
  await expect(button).toBeVisible()
  await expect(button).toBeDisabled()

  await page.locator("form").evaluate((form) => {
    ;(form as HTMLFormElement).requestSubmit()
  })
  await page.waitForTimeout(250)

  expect(apiCalls).toBe(1)
  const opened = await page.evaluate(
    () => (window as unknown as { __opened: string[] }).__opened
  )
  expect(opened).toHaveLength(1)
})

test("footer links to the privacy page", async ({ page }) => {
  await page.goto("/")
  await page
    .locator("footer")
    .getByRole("link", { name: "Kebijakan Privasi" })
    .click()

  await expect(page).toHaveURL(/\/privacy$/)
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Kebijakan Privasi"
  )
})

test("footer links to the terms page", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  await page
    .locator("footer")
    .getByRole("link", { name: "Syarat dan Ketentuan" })
    .click()

  await expect(page).toHaveURL(/\/terms$/)
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Syarat dan Ketentuan"
  )
})

test("order consent links to the terms page", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/order")
  await page.locator('form a[href="/terms"]').click()

  await expect(page).toHaveURL(/\/terms$/)
})
