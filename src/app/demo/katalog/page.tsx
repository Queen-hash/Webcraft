import type { Metadata } from "next"
import { Archivo } from "next/font/google"
import { DemoHandoffBar } from "@/components/demo/DemoHandoffBar"
import { defaultOgImage, defaultTwitterImages } from "@/lib/seo"
import { KatalogExperience } from "./KatalogExperience"
import "./styles.css"

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-archivo",
  display: "swap",
})

const pageTitle = "Lapis - Contoh Katalog Produk Fashion"
const pageDescription =
  "Contoh katalog produk dengan filter kategori, ukuran, warna, harga, detail produk, panduan ukuran, dan keranjang pesanan lewat WhatsApp."

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  authors: [{ name: "Lapis" }],
  creator: "Lapis",
  publisher: "Lapis",
  keywords: ["contoh katalog produk", "katalog fashion", "demo katalog", "keranjang WhatsApp"],
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    siteName: "Lapis",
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

export default function KatalogDemoPage() {
  return (
    <>
      <DemoHandoffBar demoName="Lapis" serviceId="product-catalog" />
      <div data-katalog className={archivo.variable}>
        <KatalogExperience />
      </div>
    </>
  )
}
