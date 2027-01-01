import type { Metadata } from "next"
import { siteConfig } from "@/lib/site"
import { defaultOgImage, defaultTwitterImages } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Minta Penawaran Website",
  description:
    "Isi formulir permintaan penawaran website WebCraft: pilih layanan, jelaskan kebutuhan, lalu kami menghubungi Anda lewat WhatsApp pada hari kerja.",
  alternates: { canonical: "/order" },
  openGraph: {
    title: "Minta Penawaran Website | WebCraft",
    description:
      "Pilih layanan, jelaskan kebutuhan website Anda, dan kami menghubungi Anda lewat WhatsApp.",
    url: "/order",
    type: "website",
    locale: "id_ID",
    siteName: siteConfig.name,
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Minta Penawaran Website | WebCraft",
    description:
      "Pilih layanan, jelaskan kebutuhan website Anda, dan kami menghubungi Anda lewat WhatsApp.",
    images: defaultTwitterImages,
  },
}

export default function OrderLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
