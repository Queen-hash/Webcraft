/**
 * Single source of truth for the public site identity.
 * Every metadata route, structured-data block, and page canonical reads from
 * here so the domain can never drift between files again.
 */
export const siteConfig = {
  name: "WebCraft",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://webcraft.id").replace(/\/+$/, ""),
  email: "hello@webcraft.id",
  phoneE164: "+6285926512865",
  phoneDisplay: "+62 859-2651-2865",
  whatsapp: "6285926512865",
  city: "Jakarta",
  countryCode: "ID",
  description:
    "Jasa pembuatan website company profile, landing page, katalog produk, dan pengembangan khusus untuk bisnis di Indonesia. Desain responsif, terhubung WhatsApp, dan SEO dasar.",
} as const

export function absoluteUrl(path = "/"): string {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`
}
