import { expect, test, type Page } from "@playwright/test"

const slides = (page: Page) =>
  page.locator('#portfolio [aria-roledescription="slide"], #portfolio [data-portfolio-track] > *')

const track = (page: Page) => page.locator("#portfolio [data-portfolio-track]")

async function openPortfolio(page: Page, width: number) {
  await page.setViewportSize({ width, height: 900 })
  await page.goto("/")
  await page.locator("#portfolio").scrollIntoViewIfNeeded()
  await page.mouse.move(5, 5)
  await expect(page.locator("#portfolio [data-portfolio-carousel]")).toBeVisible()
  await page.waitForTimeout(900)
}

test("portfolio shows four unique demos, each with a working link", async ({
  page,
}) => {
  await openPortfolio(page, 1280)

  const uniqueTitles = await page
    .locator("#portfolio [data-portfolio-track] > * h3")
    .allTextContents()
  expect(new Set(uniqueTitles).size).toBe(4)

  for (const href of [
    "/demo/property",
    "/demo/cafe",
    "/demo/saas",
    "/demo/katalog",
  ]) {
    await expect(page.locator(`#portfolio a[href="${href}"]`).first()).toBeVisible()
  }
})

test("marquee animates left and pauses on hover", async ({ page }) => {
  await openPortfolio(page, 1280)

  const trackEl = track(page)
  const state = () =>
    trackEl.evaluate((el) => getComputedStyle(el).animationPlayState)

  expect(await state()).toBe("running")

  await page.locator("#portfolio [data-portfolio-carousel]").hover()
  await page.waitForTimeout(200)
  expect(await state()).toBe("paused")

  await page.mouse.move(5, 5)
  await page.waitForTimeout(200)
  expect(await state()).toBe("running")
})

test("no prev/next buttons or pagination dots remain", async ({ page }) => {
  await openPortfolio(page, 1280)

  await expect(
    page.getByRole("button", { name: "Contoh website berikutnya" })
  ).toHaveCount(0)
  await expect(
    page.getByRole("button", { name: "Contoh website sebelumnya" })
  ).toHaveCount(0)
  await expect(page.locator('#portfolio [aria-label^="Halaman"]')).toHaveCount(0)
})

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" })

  test("marquee animation is disabled", async ({ page }) => {
    await openPortfolio(page, 1280)

    const animation = await track(page).evaluate(
      (el) => getComputedStyle(el).animationName
    )
    expect(animation).toBe("none")
  })
})
