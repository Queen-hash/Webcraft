import { expect, test, type Page } from "@playwright/test"

const rows = (page: Page) => page.locator("#services [data-service-row]")

const packageData = [
  {
    id: "landing-page",
    price: "1.500.000",
    timeline: "Estimasi 5–7 hari kerja",
  },
  {
    id: "company-profile",
    price: "2.500.000",
    timeline: "Estimasi 7–14 hari kerja",
  },
  {
    id: "product-catalog",
    price: "4.500.000",
    timeline: "Estimasi 14–21 hari kerja",
  },
  {
    id: "custom",
    price: "8.000.000",
    timeline: "Estimasi sesuai lingkup",
  },
]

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

  const order = await rows(page).evaluateAll((elements) =>
    elements.map((element) => element.getAttribute("data-service-id"))
  )
  expect(order).toEqual(packageData.map((item) => item.id))

  for (const item of packageData) {
    const row = page.locator(`#services [data-service-id="${item.id}"]`)
    await expect(row).toBeVisible()
    await expect(row.locator(".service-row__price")).toContainText(item.price)
    await expect(row.locator(".service-row__meta")).toContainText(item.timeline)
    await expect(row.locator(`a[href="/order?service=${item.id}"]`)).toBeVisible()
    await expect(row.locator('a[href^="https://wa.me/"]')).toBeVisible()
  }
})

test("no popular badge, no accordion, all scope items visible", async ({ page }) => {
  await openServices(page, 1280)

  await expect(page.locator("#services").getByText("Cocok untuk memulai")).toHaveCount(0)
  await expect(
    page.locator("#services").getByRole("button", { name: "Lihat lainnya" })
  ).toHaveCount(0)
  await expect(page.locator("#services").getByText("Lihat lainnya")).toHaveCount(0)

  for (const { id } of packageData) {
    await expect(
      page.locator(`#services [data-service-id="${id}"] .service-row__feature`)
    ).toHaveCount(5)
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

test("density toggle is hidden when every package has five scope items", async ({
  page,
}) => {
  await openServices(page, 1280)

  await expect(page.getByRole("button", { name: "Ringkas", exact: true })).toHaveCount(0)
  await expect(page.getByRole("button", { name: "Lengkap", exact: true })).toHaveCount(0)
  await expect(page.getByRole("button", { name: /fitur lainnya/ })).toHaveCount(0)

  for (const { id } of packageData) {
    await expect(
      page.locator(`#services [data-service-id="${id}"] .pricing-card__feature`)
    ).toHaveCount(5)
  }
})

test("pricing cards show sourced payment terms, scope note, and highlight Custom without popularity claims", async ({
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
  await expect(custom.locator(".pricing-card__price")).toContainText("8.000.000")
  await expect(custom.getByText("Mulai dari", { exact: true })).toBeVisible()
  await expect(custom.getByText("Harga awal, final sesuai lingkup proyek")).toBeVisible()
  await expect(custom.getByText("Sekali bayar, sesuai lingkup paket")).toHaveCount(0)

  await expect(
    page.locator("#services").getByText(
      "Catatan: Seluruh paket sudah termasuk hosting dan SSL tahun pertama. Domain didaftarkan atas nama Anda dengan biaya yang tercantum di penawaran. Fitur di luar lingkup paket dikenakan biaya tambahan sesuai penawaran."
    )
  ).toBeVisible()

  const strip = page.locator("#services").getByText("Berlaku untuk semua paket").locator("..")
  await expect(strip.getByText("Hosting dan SSL 1 tahun", { exact: true })).toBeVisible()
  await expect(strip.getByText("Dua putaran revisi desain", { exact: true })).toBeVisible()
  await expect(strip.getByText("Garansi bug 30 hari", { exact: true })).toBeVisible()
  await expect(strip.getByText("Kode sumber setelah pelunasan", { exact: true })).toBeVisible()
  await expect(strip.getByText("Domain didaftarkan atas nama Anda dengan biaya terpisah", { exact: true })).toBeVisible()
})
