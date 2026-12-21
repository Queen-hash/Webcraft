import { expect, test } from "@playwright/test"

test("about section states the work and links to services and demos", async ({
  page,
}) => {
  await page.goto("/")

  const about = page.locator("#about")
  await expect(about).toBeVisible()
  await expect(about.getByText("Tentang Kami", { exact: true })).toBeVisible()
  await expect(
    about.getByRole("heading", {
      level: 2,
      name: "Punya Rumah Sendiri di Internet",
    })
  ).toBeVisible()
  await expect(
    about.getByRole("link", { name: "Layanan & Harga" })
  ).toHaveAttribute("href", "#services")
  await expect(
    about.getByRole("link", { name: "Buka Tiga Demo" })
  ).toHaveAttribute("href", "/demo")
  await expect(
    about.getByRole("link", { name: "Syarat & Ketentuan" })
  ).toHaveAttribute("href", "/terms")
})

test("header links Tentang to the section that exists", async ({ page }) => {
  await page.goto("/")

  const tentang = page
    .getByRole("navigation", { name: "Navigasi utama" })
    .getByRole("link", { name: "Tentang" })

  await expect(tentang).toHaveAttribute("href", "/#about")
  await expect(page.locator("#about")).toHaveCount(1)
})

test("demo index lists the three working demos", async ({ page }) => {
  await page.goto("/demo")

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Tiga Demo yang Bisa Anda Buka",
    })
  ).toBeVisible()

  const links = page.locator('a[href^="/demo/"]')
  await expect(links).toHaveCount(3)

  for (const href of ["/demo/property", "/demo/cafe", "/demo/saas"]) {
    await expect(page.locator(`a[href="${href}"]`)).toBeVisible()
  }
})

test("order page offers the three demos before the form", async ({ page }) => {
  await page.goto("/order")

  for (const [name, href] of [
    ["Properti", "/demo/property"],
    ["Kafe", "/demo/cafe"],
    ["SaaS", "/demo/saas"],
  ]) {
    await expect(
      page.getByRole("link", { name, exact: true })
    ).toHaveAttribute("href", href)
  }
})

test("footer exposes direct contact links without a separate CTA section", async ({
  page,
}) => {
  await page.goto("/")

  await expect(page.locator("#contact")).toHaveCount(0)

  const footer = page.getByRole("contentinfo")
  await expect(
    footer.getByRole("link", { name: "Pesan Sekarang" })
  ).toHaveAttribute("href", "/order")
  await expect(
    footer.getByRole("link", { name: "Chat WhatsApp" })
  ).toHaveAttribute("href", /^https:\/\/wa\.me\/6285926512865/)
  await expect(
    footer.getByRole("link", { name: "hello@webcraft.id" })
  ).toHaveAttribute("href", "mailto:hello@webcraft.id")
})
