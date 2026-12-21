import type { Metadata, Viewport } from "next"
import Script from "next/script"
import { Poppins, Open_Sans } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { SkipLink } from "@/components/layout/SkipLink"
import { ThemeProvider } from "@/components/providers/ThemeProvider"
import { services } from "@/data/services"
import { defaultOgImage, defaultTwitterImages } from "@/lib/seo"
import { siteConfig } from "@/lib/site"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
})

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "WebCraft - Jasa Pembuatan Website Indonesia",
    template: "%s | WebCraft",
  },
  description: "Jasa pembuatan website company profile, landing page, katalog produk, dan pengembangan khusus. Desain khusus, responsif, terintegrasi WhatsApp, dan SEO dasar. Konsultasi gratis.",
  keywords: [
    "jasa pembuatan website",
    "website company profile",
    "landing page",
    "katalog produk online",
    "web development indonesia",
    "website murah jakarta",
    "jasa website profesional",
  ],
  authors: [{ name: "WebCraft" }],
  creator: "WebCraft",
  publisher: "WebCraft",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "WebCraft - Jasa Pembuatan Website Indonesia",
    description: "Jasa pembuatan website company profile, landing page, katalog produk, dan pengembangan khusus. Desain khusus, responsif, dan terintegrasi WhatsApp.",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "WebCraft - Jasa Pembuatan Website",
    description: "Jasa pembuatan website company profile, landing page, katalog produk, dan pengembangan khusus.",
    images: defaultTwitterImages,
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
}

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/images/logo-icon.png`,
      description: siteConfig.description,
      email: siteConfig.email,
      telephone: siteConfig.phoneE164,
      areaServed: { "@type": "Country", name: "Indonesia" },
      address: {
        "@type": "PostalAddress",
        addressLocality: siteConfig.city,
        addressCountry: siteConfig.countryCode,
      },
      knowsLanguage: "id-ID",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Layanan WebCraft",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          name: service.name,
          description: service.shortDescription,
          url: `${siteConfig.url}/order?service=${service.id}`,
          ...(service.startsFrom
            ? {
                priceSpecification: {
                  "@type": "PriceSpecification",
                  priceCurrency: "IDR",
                  minPrice: service.price,
                },
              }
            : { price: service.price, priceCurrency: "IDR" }),
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      inLanguage: "id-ID",
      publisher: { "@id": `${siteConfig.url}/#organization` },
    },
  ],
}

const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN?.trim()

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="id"
      className={`${poppins.variable} ${openSans.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://wa.me" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <noscript>
          <style>{`[data-reveal-root] [data-scroll-reveal], [data-reveal-root] [data-reveal-line] { opacity: 1 !important; transform: none !important; } .process-progress { transform: scaleY(1) !important; }`}</style>
        </noscript>
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          <SkipLink />
          <Header />
          <main id="main-content" className="site-main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </ThemeProvider>
        {plausibleDomain ? (
          <Script
            data-domain={plausibleDomain}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  )
}