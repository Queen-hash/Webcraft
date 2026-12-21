import type { Metadata } from "next"
import { Fraunces } from "next/font/google"
import { DemoHandoffBar } from "@/components/demo/DemoHandoffBar"
import { defaultOgImage, defaultTwitterImages } from "@/lib/seo"
import { CafeExperience } from "./CafeExperience"
import "./styles.css"

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
})

const pageTitle = "Ruang Rasa - Contoh Website Kafe & Restoran"
const pageDescription =
  "Contoh landing page kafe dengan menu digital, reservasi meja via WhatsApp, peta lokasi, galeri makanan, dan pesan antar."

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  authors: [{ name: "Ruang Rasa" }],
  creator: "Ruang Rasa",
  publisher: "Ruang Rasa",
  keywords: ["contoh website kafe", "landing page restoran", "demo kafe", "reservasi meja"],
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    siteName: "Ruang Rasa",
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

export default function CafeDemoPage() {
  return (
    <>
      <DemoHandoffBar demoName="Ruang Rasa" serviceId="landing-page" />
      <div data-ruang-rasa className={fraunces.variable}>
        <CafeExperience />
      </div>
    </>
  )
}
