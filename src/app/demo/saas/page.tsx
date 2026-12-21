import type { Metadata } from "next"
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google"
import { DemoHandoffBar } from "@/components/demo/DemoHandoffBar"
import { defaultOgImage, defaultTwitterImages } from "@/lib/seo"
import { SaasExperience } from "./SaasExperience"
import "./styles.css"

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-kendali-sans",
  display: "swap",
})

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-kendali-mono",
  display: "swap",
})

const pageTitle = "Kendali - Contoh Dashboard Admin"
const pageDescription =
  "Contoh panel admin dengan ringkasan statistik, tabel transaksi, manajemen pengguna, multi-role access, ekspor data, dan mode terang atau gelap."

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  authors: [{ name: "Kendali" }],
  creator: "Kendali",
  publisher: "Kendali",
  keywords: ["contoh dashboard admin", "panel admin", "demo dashboard", "multi-role access"],
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    siteName: "Kendali",
    type: "website",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: defaultTwitterImages,
  },
  robots: { index: false, follow: false },
}

export default function SaasDemoPage() {
  return (
    <>
      <DemoHandoffBar demoName="Kendali" serviceId="custom" />
      <div data-kendali className={`${plexSans.variable} ${plexMono.variable}`}>
        <SaasExperience />
      </div>
    </>
  )
}
