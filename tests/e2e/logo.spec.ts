import { expect, test } from "@playwright/test"

test("header and footer render the brand mark in both slots", async ({
  page,
}) => {
  await page.goto("/")

  for (const scope of ["header", "footer"]) {
    const brand = page
      .locator(scope)
      .getByRole("link", { name: "WebCraft, beranda" })

    await expect(brand).toBeVisible()
    await expect(brand.locator("img")).toHaveCount(2)

    const box = await brand.locator("img").first().boundingBox()
    expect(box?.width ?? 0).toBeGreaterThan(20)
    expect(box?.height ?? 0).toBeGreaterThan(20)

    await expect
      .poll(() =>
        brand
          .locator("img")
          .first()
          .evaluate((img: HTMLImageElement) => img.naturalWidth)
      )
      .toBeGreaterThan(0)
  }
})

test("logo swaps to the dark artwork when the theme changes", async ({
  page,
}) => {
  await page.goto("/")

  const brand = page
    .locator("header")
    .getByRole("link", { name: "WebCraft, beranda" })
  const [lightLogo, darkLogo] = [
    brand.locator('img[src*="logo-mark-light"]'),
    brand.locator('img[src*="logo-mark-dark"]'),
  ]

  await expect(lightLogo).toBeVisible()
  await expect(darkLogo).toBeHidden()

  await page.getByRole("button", { name: "Aktifkan mode gelap" }).click()

  await expect(page.locator("html")).toHaveClass(/dark/)
  await expect(darkLogo).toBeVisible()
  await expect(lightLogo).toBeHidden()

  await page.getByRole("button", { name: "Aktifkan mode terang" }).click()

  await expect(lightLogo).toBeVisible()
  await expect(darkLogo).toBeHidden()
})

test("favicon and social image use the brand mark", async ({ page, request }) => {
  await page.goto("/")

  const iconHref = await page
    .locator('link[rel="icon"]')
    .first()
    .getAttribute("href")
  expect(iconHref).toContain("icon")

  const icon = await request.get("/icon.png")
  expect(icon.status()).toBe(200)
  expect(icon.headers()["content-type"]).toContain("image/png")
  expect((await icon.body()).length).toBeGreaterThan(1000)

  const og = await request.get("/opengraph-image")
  expect(og.status()).toBe(200)
  expect(og.headers()["content-type"]).toContain("image/png")
  expect((await og.body()).length).toBeGreaterThan(1000)
})
