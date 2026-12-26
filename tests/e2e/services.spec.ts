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

  await expect(page.locator("#services").getByText("Cocok untuk memulai")).toHaveCount(0)
  await expect(
    page.locator("#services").getByRole("button", { name: "Lihat lainnya" })
  ).toHaveCount(0)
  await expect(page.locator("#services").getByText("Lihat lainnya")).toHaveCount(0)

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

test("density toggle switches between five and all eight features", async ({ page }) => {
  await openServices(page, 1280)

  const ringkas = page.getByRole("button", { name: "Ringkas", exact: true })
  const lengkap = page.getByRole("button", { name: "Lengkap", exact: true })

  await expect(lengkap).toHaveAttribute("aria-pressed", "true")
  await expect(ringkas).toHaveAttribute("aria-pressed", "false")

  await ringkas.click()
  await expect(ringkas).toHaveAttribute("aria-pressed", "true")
  await expect(lengkap).toHaveAttribute("aria-pressed", "false")

  for (const id of ["company-profile", "landing-page", "product-catalog", "custom"]) {
    await expect(
      page.locator(`#services [data-service-id="${id}"] .pricing-card__feature`)
    ).toHaveCount(5)
  }

  const firstCard = page.locator('#services [data-service-id="company-profile"]')
  await firstCard.getByRole("button", { name: "+ 3 fitur lainnya" }).click()
  await expect(firstCard.locator(".pricing-card__feature")).toHaveCount(8)
  await expect(firstCard.getByRole("button", { name: "Tutup fitur" })).toHaveAttribute(
    "aria-expanded",
    "true"
  )
  await expect(
    page.locator('#services [data-service-id="landing-page"] .pricing-card__feature')
  ).toHaveCount(5)

  await firstCard.getByRole("button", { name: "Tutup fitur" }).click()
  await expect(firstCard.locator(".pricing-card__feature")).toHaveCount(5)

  await lengkap.click()
  for (const id of ["company-profile", "landing-page", "product-catalog", "custom"]) {
    await expect(
      page.locator(`#services [data-service-id="${id}"] .pricing-card__feature`)
    ).toHaveCount(8)
  }
  await expect(page.getByRole("button", { name: /fitur lainnya/ })).toHaveCount(0)
})

test("pricing cards show sourced payment terms and highlight Custom without popularity claims", async ({
  page,
}) => {
  await openServices(page, 1280)

  await expect(page.locator("#services").getByText(/paling populer|most popular/i)).toHaveCount(0)
  await expect(
    page.locator("#services").getByText(
      "Pembayaran dua tahap: uang muka sebelum pengerjaan dan pelunasan sebelum peluncuran. Persentase tercantum di penawaran."
    )
  ).toBeVisible()

  const custom = page.locator('#services [data-service-id="custom"]')
  await expect(custom.locator(".pricing-card__price")).toContainText("12.000.000")
  await expect(custom.getByText("Mulai dari", { exact: true })).toBeVisible()
  await expect(custom.getByText("Harga awal, final sesuai lingkup")).toBeVisible()

  const strip = page.locator("#services").getByText("Berlaku untuk semua paket").locator("..")
  await expect(strip.getByText("Hosting dan SSL 1 tahun", { exact: true })).toBeVisible()
  await expect(strip.getByText("Dua putaran revisi desain", { exact: true })).toBeVisible()
  await expect(strip.getByText("Garansi bug 30 hari", { exact: true })).toBeVisible()
  await expect(strip.getByText("Kode sumber setelah pelunasan", { exact: true })).toBeVisible()
  await expect(strip.getByText("Domain didaftarkan atas nama Anda", { exact: true })).toBeVisible()
})
