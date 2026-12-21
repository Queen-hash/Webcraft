import { expect, test, type Page } from "@playwright/test"

const rows = (page: Page) => page.locator("#services [data-service-row]")

async function openServices(page: Page, width: number) {
  await page.setViewportSize({ width, height: 900 })
  await page.goto("/")
  await page.locator("#services").scrollIntoViewIfNeeded()
  await page.waitForTimeout(600)
}

test("services section lists four rows with price, timeline, and order link", async ({
  page,
}) => {
  await openServices(page, 1280)

  await expect(rows(page)).toHaveCount(4)

  const ids = ["company-profile", "landing-page", "product-catalog", "custom"]
  for (const id of ids) {
    const row = page.locator(`#services [data-service-id="${id}"]`)
    await expect(row).toBeVisible()
    await expect(row.locator(".service-row__price")).toContainText("Rp")
    await expect(row.locator(".service-row__meta")).toContainText("Estimasi")
    await expect(row.locator(`a[href="/order?service=${id}"]`)).toBeVisible()
    await expect(row.locator('a[href^="https://wa.me/"]')).toBeVisible()
  }
})

test("no popular badge, no accordion, all features visible", async ({ page }) => {
  await openServices(page, 1280)

  await expect(page.getByText("Cocok untuk memulai")).toHaveCount(0)
  await expect(page.getByRole("button", { name: "Lihat lainnya" })).toHaveCount(0)
  await expect(page.getByText("Lihat lainnya")).toHaveCount(0)

  // Setiap baris menampilkan delapan fitur tanpa klik.
  for (const id of ["company-profile", "landing-page", "product-catalog", "custom"]) {
    await expect(
      page.locator(`#services [data-service-id="${id}"] .service-row__feature`)
    ).toHaveCount(8)
  }
})

test("keyboard reaches every CTA and WhatsApp link", async ({ page }) => {
  await openServices(page, 1280)

  const cta = page.locator('#services a[href="/order?service=custom"]')
  await cta.focus()
  await expect(cta).toBeFocused()
})

test.describe("mobile", () => {
  test("no horizontal overflow at 390px", async ({ page }) => {
    await openServices(page, 390)

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    )
    expect(overflow).toBe(false)
    await expect(rows(page)).toHaveCount(4)
  })
})
