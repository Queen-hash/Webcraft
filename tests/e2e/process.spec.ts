import { expect, test, type Page } from "@playwright/test"

const steps = [
  { title: "Konsultasi dan Riset", detail: "Wawancara kebutuhan 30–60 menit" },
  { title: "Desain dan Prototipe", detail: "Prototipe interaktif (Figma)" },
  { title: "Pengembangan", detail: "Integrasi WhatsApp, Google Maps, dan analitik" },
  { title: "Pengujian dan Peluncuran", detail: "Peluncuran ke server produksi dan domain" },
  { title: "Dukungan Setelah Peluncuran", detail: "Perbaikan bug 30 hari kalender setelah peluncuran" },
]

const cards = (page: Page) => page.locator("#process [data-process-step]")

async function openProcess(page: Page, width: number) {
  await page.setViewportSize({ width, height: 900 })
  await page.goto("/")
  await page.locator("#process").scrollIntoViewIfNeeded()
  await page.waitForTimeout(500)
}

test("process section renders five flat steps with dashed connectors on desktop", async ({
  page,
}) => {
  await openProcess(page, 1280)

  await expect(page.locator("#process")).toBeVisible()
  await expect(
    page.locator("#process").getByRole("heading", { name: "Dari Ide Hingga Online" })
  ).toBeVisible()
  await expect(cards(page)).toHaveCount(5)
  await expect(page.locator("#process .process-card")).toHaveCount(5)

  for (const [index, step] of steps.entries()) {
    const card = cards(page).nth(index)
    await card.scrollIntoViewIfNeeded()
    await expect(card.getByRole("heading", { name: step.title })).toBeVisible()
    await expect(card.getByText(step.detail, { exact: true })).toBeVisible()
    await expect(card.locator("svg.process-pin")).toHaveCount(0)
    await expect(card).toHaveAttribute("data-visible", "true")
  }

  const connectors = page.locator("#process .process-connector")
  await expect(connectors).toHaveCount(4)
  for (const connector of await connectors.all()) {
    await expect(connector).toHaveAttribute("d", /^M \d+ \d+ C /)
  }
  await expect(page.locator("#process .process-board > svg")).toBeVisible()

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth
  )
  expect(overflow).toBe(false)
})

test("process section stacks cleanly on mobile without connectors or horizontal overflow", async ({
  page,
}) => {
  await openProcess(page, 390)

  await expect(cards(page)).toHaveCount(5)
  await expect(page.locator("#process .process-connector")).toHaveCount(0)
  await expect(page.locator("#process .process-board > svg")).toBeHidden()

  const geometry = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth > window.innerWidth,
    cards: [...document.querySelectorAll("#process .process-card")].map((card) => {
      const rect = card.getBoundingClientRect()
      return { left: rect.left, right: rect.right }
    }),
  }))
  expect(geometry.overflow).toBe(false)
  expect(geometry.cards).toHaveLength(5)
  for (const rect of geometry.cards) {
    expect(rect.left).toBeGreaterThanOrEqual(0)
    expect(rect.right).toBeLessThanOrEqual(390)
  }
})

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" })

  test("all steps are visible immediately and no loop animation runs", async ({ page }) => {
    await openProcess(page, 1280)

    await expect(cards(page)).toHaveCount(5)
    const hidden = await page
      .locator("#process [data-scroll-reveal]")
      .evaluateAll(
        (nodes) => nodes.filter((node) => node.getAttribute("data-visible") !== "true").length
      )
    expect(hidden).toBe(0)

    await expect(page.locator("#process .process-connector")).toHaveCount(4)
    const animations = await page.evaluate(() =>
      ["#process .process-card", "#process .process-connector"].map(
        (selector) => getComputedStyle(document.querySelector(selector)!).animationName
      )
    )
    expect(animations).toEqual(["none", "none"])
  })
})
