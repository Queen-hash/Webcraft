import { expect, test, type Page } from "@playwright/test"

function waMessage(href: string) {
  return new URL(href).searchParams.get("text") ?? ""
}

async function meta(page: Page, selector: string) {
  return page.locator(selector).first().getAttribute("content")
}

const demoCases = [
  {
    path: "/demo/property",
    name: "Prima Properti",
    service: "company-profile",
    hasWhatsApp: true,
  },
  {
    path: "/demo/cafe",
    name: "Ruang Rasa",
    service: "landing-page",
    hasWhatsApp: true,
  },
  {
    path: "/demo/saas",
    name: "Kendali",
    service: "custom",
    hasWhatsApp: false,
  },
  {
    path: "/demo/katalog",
    name: "Lapis",
    service: "product-catalog",
    hasWhatsApp: true,
  },
] as const

test("prelaunch route and waitlist API are removed", async ({ request }) => {
  expect((await request.get("/prelaunch")).status()).toBe(404)
  expect((await request.get("/api/waitlist")).status()).toBe(404)

  const sitemap = await (await request.get("/sitemap.xml")).text()
  expect(sitemap).not.toContain("/prelaunch")
})

for (const demo of demoCases) {
  test(`${demo.name} demo has an exit bar and WebCraft handoff`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto(demo.path)

    await expect(
      page.getByRole("link", { name: "Lihat semua demo" })
    ).toHaveAttribute("href", "/demo")
    await expect(
      page.getByRole("link", { name: "Konsultasi website ini" })
    ).toHaveAttribute("href", `/order?service=${demo.service}`)

    if (!demo.hasWhatsApp) return

    const waLinks = page.locator('a[href*="wa.me/6285926512865"]')
    await expect.poll(() => waLinks.count()).toBeGreaterThan(0)

    const hrefs = await waLinks.evaluateAll((links) =>
      links.map((link) => link.getAttribute("href") ?? "")
    )
    for (const href of hrefs) {
      const message = waMessage(href)
      expect(message.startsWith("Halo WebCraft")).toBe(true)
      expect(message).not.toMatch(/^Halo (Prima Properti|Ruang Rasa)/)
    }
  })
}

test("cafe reservation form opens a WebCraft WhatsApp message", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const state = window as Window & { __opened?: string[] }
    state.__opened = []
    window.open = ((url?: string | URL) => {
      state.__opened?.push(String(url))
      return null
    }) as typeof window.open
  })

  await page.goto("/demo/cafe")

  const form = page.locator("form.rr-form")
  await form.locator('input[name="name"]').fill("Uji Demo")
  const tomorrow = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10)
  await form.locator('input[name="date"]').fill(tomorrow)
  await form
    .getByRole("button", { name: "Kirim reservasi via WhatsApp" })
    .click()

  const opened = await page.evaluate(
    () => (window as Window & { __opened?: string[] }).__opened ?? []
  )
  expect(opened).toHaveLength(1)
  const message = waMessage(opened[0])
  expect(message.startsWith("Halo WebCraft")).toBe(true)
  expect(message).toContain("demo Ruang Rasa")
  await expect(form.locator(".rr-form__status")).toContainText(
    "WhatsApp WebCraft"
  )
})

test("Lapis checkout opens a WebCraft WhatsApp message", async ({ page }) => {
  await page.goto("/demo/katalog")

  await page.getByRole("button", { name: "Lihat detail" }).first().click()
  const detail = page.getByRole("dialog", { name: "Kaos Katun Berat" })
  await expect(detail).toBeVisible()
  await detail.getByRole("button", { name: "S", exact: true }).click()
  await detail.getByRole("button", { name: "Putih tulang" }).click()
  await detail.getByRole("button", { name: "Tambah ke keranjang" }).click()
  await expect(
    detail.getByText("Kaos Katun Berat ditambahkan ke keranjang.")
  ).toBeVisible()
  await detail.getByRole("button", { name: "Tutup detail produk" }).click()

  await page.getByRole("button", { name: /Buka keranjang, 1 item/ }).click()
  const cart = page.getByRole("dialog", { name: "Keranjang" })
  const checkout = cart.getByRole("link", { name: "Pesan lewat WhatsApp" })
  await expect(checkout).toBeVisible()
  const href = (await checkout.getAttribute("href")) ?? ""
  const message = waMessage(href)
  expect(message.startsWith("Halo WebCraft")).toBe(true)
  expect(message).toContain("Kaos Katun Berat")
})

test("Kendali sidebar close button is hidden on desktop and closes the mobile menu", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/demo/saas")
  const sidebar = page.locator("#kd-sidebar")
  const closeButton = page.locator("button.kd-sidebar-close")
  await expect(closeButton).toBeHidden()

  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByRole("button", { name: "Buka menu navigasi" }).click()
  await expect(sidebar).toHaveAttribute("data-open", "true")
  await expect(closeButton).toBeVisible()
  await closeButton.click()
  await expect(sidebar).not.toHaveAttribute("data-open", "true")
})

test("Kendali primary button keeps contrast and role select is labelled", async ({
  page,
}) => {
  await page.goto("/demo/saas")

  const button = page.locator(".kd-headactions .kd-btn--primary")
  const colors = await button.evaluate((element) => {
    const style = getComputedStyle(element)
    return { color: style.color, background: style.backgroundColor }
  })
  expect(colors).toEqual({
    color: "rgb(255, 255, 255)",
    background: "rgb(43, 63, 242)",
  })

  await expect(
    page.getByRole("combobox", { name: "Peran aktif" })
  ).toHaveValue("admin")
})

test("Ruang Rasa brand link accessible name includes its visible text", async ({
  page,
}) => {
  await page.goto("/demo/cafe")

  const brand = page.locator("a.rr-brand").first()
  const visible = (
    await brand.locator(".rr-brand__name, .rr-brand__sub").allInnerTexts()
  )
    .join(" ")
    .replace(/\s+/g, " ")
    .trim()
  expect(visible).toMatch(/Ruang Rasa KAFE & DAPUR/i)

  await expect(
    page.getByRole("link", { name: new RegExp(visible, "i") }).first()
  ).toHaveAttribute("href", "#atas")
})

test("demo index shows preview images and a clear order CTA", async ({
  page,
}) => {
  await page.goto("/demo")

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Empat Demo yang Bisa Anda Buka",
    })
  ).toBeVisible()

  const cards = page.locator('main a[href^="/demo/"]')
  await expect(cards).toHaveCount(4)

  for (const href of [
    "/demo/property",
    "/demo/cafe",
    "/demo/saas",
    "/demo/katalog",
  ]) {
    const card = page.locator(`main a[href="${href}"]`)
    await expect(card).toBeVisible()
    const image = card.locator("img")
    await expect(image).toHaveCount(1)
    await expect(image).toHaveAttribute("alt", /\S/)
    await expect(image).toHaveAttribute("src", /\.webp/)
  }

  const orderCta = page.locator('main a[href="/order"]').first()
  await expect(orderCta).toBeVisible()
  const whatsappCta = page.locator('main a[href^="https://wa.me/"]').first()
  await expect(whatsappCta).toBeVisible()
})

test("demo index exposes its own social metadata and image", async ({
  page,
}) => {
  await page.goto("/demo")

  expect(await meta(page, 'meta[property="og:title"]')).toBe(
    "Demo Website | WebCraft"
  )
  expect(await meta(page, 'meta[property="og:url"]')).toMatch(/\/demo$/)
  expect(await meta(page, 'meta[property="og:image"]')).toContain(
    "opengraph-image"
  )
  expect(await meta(page, 'meta[name="twitter:title"]')).toBe(
    "Demo Website | WebCraft"
  )
  expect(await meta(page, 'meta[name="twitter:image"]')).toContain(
    "opengraph-image"
  )
})

for (const [path, title] of [
  ["/order", "Form Pemesanan Website | WebCraft"],
  ["/terms", "Syarat dan Ketentuan | WebCraft"],
  ["/privacy", "Kebijakan Privasi | WebCraft"],
] as const) {
  test(`${path} has complete social metadata`, async ({ page }) => {
    await page.goto(path)

    expect(await meta(page, 'meta[property="og:title"]')).toBe(title)
    expect(await meta(page, 'meta[property="og:url"]')).toMatch(
      new RegExp(`${path}$`)
    )
    expect(await meta(page, 'meta[property="og:image"]')).toContain(
      "opengraph-image"
    )
    expect(await meta(page, 'meta[name="twitter:image"]')).toContain(
      "opengraph-image"
    )
  })
}

test("portfolio serves optimized WebP images through next/image", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/")

  const portfolio = page.locator("#portfolio")
  await portfolio.scrollIntoViewIfNeeded()

  for (const name of ["property", "cafe", "saas"]) {
    const image = portfolio.locator(`img[src*="${name}"]`).first()
    await expect(image).toBeAttached()
    const src = (await image.getAttribute("src")) ?? ""
    expect(src).toContain("/_next/image")
    expect(src).toContain(".webp")
    await expect(image).toHaveAttribute("srcset", /w=/)
  }
})

test("privacy policy covers automation and optional cookieless analytics", async ({
  page,
}) => {
  await page.goto("/privacy")

  const text = await page.locator("main").innerText()
  expect(text).toContain("CRM")
  expect(text).toContain("Plausible")
  expect(text).toContain("tanpa cookie")
})
