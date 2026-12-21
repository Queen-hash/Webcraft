import type { Metadata } from "next"
import { siteConfig } from "@/lib/site"
import { defaultOgImage, defaultTwitterImages } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Form Pemesanan Website",
  description:
    "Isi formulir pemesanan website WebCraft: pilih layanan, jelaskan kebutuhan, lalu tim kami menghubungi Anda lewat WhatsApp.",
  alternates: { canonical: "/order" },
  openGraph: {
    title: "Form Pemesanan Website | WebCraft",
    description:
      "Pilih layanan, jelaskan kebutuhan website Anda, dan tim WebCraft menghubungi Anda lewat WhatsApp.",
    url: "/order",
    type: "website",
    locale: "id_ID",
    siteName: siteConfig.name,
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Form Pemesanan Website | WebCraft",
    description:
      "Pilih layanan, jelaskan kebutuhan website Anda, dan tim WebCraft menghubungi Anda lewat WhatsApp.",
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
