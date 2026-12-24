import { expect, test, type Page } from "@playwright/test"

const carousel = (page: Page) =>
  page.locator("#portfolio [data-portfolio-carousel]")

const scrollLeft = (page: Page) =>
  carousel(page).evaluate((el) => Math.round(el.scrollLeft))

async function openPortfolio(page: Page, width: number) {
  await page.setViewportSize({ width, height: 900 })
  await page.goto("/")
  await page.locator("#portfolio").scrollIntoViewIfNeeded()
  await page.mouse.move(5, 5)
  await expect(carousel(page)).toBeVisible()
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

test("auto-scroll advances while idle and pauses on hover", async ({ page }) => {
  await openPortfolio(page, 1280)

  const before = await scrollLeft(page)
  await page.waitForTimeout(700)
  const moving = await scrollLeft(page)
  expect(moving).toBeGreaterThan(before + 5)

  await carousel(page).hover()
  await page.waitForTimeout(200)
  const paused = await scrollLeft(page)
  await page.waitForTimeout(600)
  expect(await scrollLeft(page)).toBe(paused)

  await page.mouse.move(5, 5)
  await page.waitForTimeout(600)
  expect(await scrollLeft(page)).toBeGreaterThan(paused + 5)
})

test("carousel scrolls by drag and wheel without triggering a link", async ({
  page,
}) => {
  await openPortfolio(page, 1280)

  const box = await carousel(page).boundingBox()
  if (!box) throw new Error("Carousel tidak terlihat")

  const startX = box.x + box.width / 2
  const startY = box.y + box.height / 2

  await page.mouse.move(startX, startY)
  await page.waitForTimeout(150)
  const beforeDrag = await scrollLeft(page)

  await page.mouse.down()
  await page.mouse.move(startX - 260, startY, { steps: 8 })
  await page.mouse.up()
  await page.waitForTimeout(150)

  await expect(page).toHaveURL(/\/$/)
  const afterDrag = await scrollLeft(page)
  expect(afterDrag).toBeGreaterThan(beforeDrag + 200)

  await page.mouse.wheel(240, 0)
  await page.waitForTimeout(250)
  expect(await scrollLeft(page)).toBeGreaterThan(afterDrag + 100)
})

test("Buka demo on the duplicated visible card opens the matching demo", async ({
  page,
}) => {
  await openPortfolio(page, 1280)
  await carousel(page).hover()
  await page.waitForTimeout(150)

  const duplicateLink = page.locator(
    '#portfolio [data-portfolio-track] > *:nth-child(5) a[href="/demo/property"]'
  )
  await duplicateLink.scrollIntoViewIfNeeded()
  await duplicateLink.click()

  await expect(page).toHaveURL(/\/demo\/property$/)
  await expect(page.locator("h1").first()).toBeVisible()
})

test("clicking the card body opens its demo", async ({ page }) => {
  await openPortfolio(page, 1280)
  await carousel(page).hover()
  await page.waitForTimeout(150)

  const title = page.locator("#portfolio [data-portfolio-track] > *:nth-child(1) h3")
  const box = await title.boundingBox()
  if (!box) throw new Error("Judul kartu tidak terlihat")

  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)

  await expect(page).toHaveURL(/\/demo\/property$/)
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

  test("auto-scroll is disabled but manual scroll and links still work", async ({
    page,
  }) => {
    await openPortfolio(page, 1280)

    const before = await scrollLeft(page)
    await page.waitForTimeout(700)
    expect(await scrollLeft(page)).toBe(before)

    await carousel(page).hover()
    const box = await carousel(page).boundingBox()
    if (!box) throw new Error("Carousel tidak terlihat")
    const centerX = box.x + box.width / 2
    const centerY = box.y + box.height / 2

    await page.mouse.move(centerX, centerY)
    await page.mouse.down()
    await page.mouse.move(centerX - 220, centerY, { steps: 6 })
    await page.mouse.up()
    await page.waitForTimeout(150)
    const afterDrag = await scrollLeft(page)
    expect(afterDrag).toBeGreaterThan(before + 150)

    await page.mouse.wheel(140, 0)
    await page.waitForTimeout(250)
    expect(await scrollLeft(page)).toBeGreaterThan(afterDrag + 50)

    const cafeLink = page.locator(
      '#portfolio [data-portfolio-track] > *:nth-child(2) a[href="/demo/cafe"]'
    )
    await cafeLink.scrollIntoViewIfNeeded()
    await cafeLink.click()
    await expect(page).toHaveURL(/\/demo\/cafe$/)
  })
})
