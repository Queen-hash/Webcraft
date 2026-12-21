import type { Metadata } from "next"
import { Bricolage_Grotesque } from "next/font/google"
import { DemoHandoffBar } from "@/components/demo/DemoHandoffBar"
import { defaultOgImage, defaultTwitterImages } from "@/lib/seo"
import { PropertyExperience } from "./PropertyExperience"
import "./styles.css"

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-bricolage",
  display: "swap",
})

const pageTitle = "Prima Properti - Contoh Website Properti"
const pageDescription =
  "Contoh company profile properti dengan filter unit, galeri foto, peta lokasi, dan kontak WhatsApp."

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  authors: [{ name: "Prima Properti" }],
  creator: "Prima Properti",
  publisher: "Prima Properti",
  keywords: ["contoh website properti", "company profile properti", "demo properti"],
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    siteName: "Prima Properti",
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

export default function PropertyDemoPage() {
  return (
    <>
      <DemoHandoffBar demoName="Prima Properti" serviceId="company-profile" />
      <div data-prima-demo className={bricolage.variable}>
        <PropertyExperience />
      </div>
    </>
  )
}
