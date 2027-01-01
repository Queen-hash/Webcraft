import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react"
import { defaultOgImage, defaultTwitterImages } from "@/lib/seo"
import { siteConfig } from "@/lib/site"

const description =
  "Jelajahi empat contoh website WebCraft: company profile properti, landing page kafe, dashboard admin, dan katalog produk fashion. Lihat fitur utamanya lalu konsultasikan kebutuhan website Anda."

export const metadata: Metadata = {
  title: "Demo Website",
  description,
  alternates: { canonical: "/demo" },
  openGraph: {
    title: "Demo Website | WebCraft",
    description,
    url: "/demo",
    type: "website",
    locale: "id_ID",
    siteName: siteConfig.name,
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Demo Website | WebCraft",
    description,
    images: defaultTwitterImages,
  },
}

const demos = [
  {
    href: "/demo/property",
    name: "Prima Properti",
    kind: "Company profile properti",
    description:
      "Listing dengan filter lokasi dan harga, tombol WhatsApp per unit, galeri foto, dan peta lokasi.",
    image: "/images/property.webp",
    imageAlt: "Pratinjau demo Prima Properti dengan daftar unit dan peta lokasi",
    features: ["Filter lokasi dan harga", "Galeri foto unit", "Tombol WhatsApp per unit"],
  },
  {
    href: "/demo/cafe",
    name: "Ruang Rasa",
    kind: "Landing page kafe",
    description:
      "Menu digital, alur reservasi lewat WhatsApp, galeri makanan, dan informasi jam buka.",
    image: "/images/cafe.webp",
    imageAlt: "Pratinjau demo Ruang Rasa dengan menu digital dan foto kafe",
    features: ["Menu digital berkategori", "Alur reservasi WhatsApp", "Galeri, peta, dan pesan antar"],
  },
  {
    href: "/demo/saas",
    name: "Kendali",
    kind: "Dashboard admin",
    description:
      "Ringkasan transaksi, grafik, tabel yang bisa difilter, ekspor CSV, dan akses multi-peran.",
    image: "/images/saas.webp",
    imageAlt: "Pratinjau demo Kendali dengan grafik pendapatan dan tabel transaksi",
    features: ["Ringkasan dan grafik", "Filter serta ekspor CSV", "Akses multi-peran"],
  },
  {
    href: "/demo/katalog",
    name: "Lapis",
    kind: "Katalog produk fashion",
    description:
      "Filter kategori, ukuran, warna, dan harga, detail produk dengan galeri, panduan ukuran, serta keranjang pesanan lewat WhatsApp.",
    image: "/images/katalog.webp",
    imageAlt: "Pratinjau demo Lapis dengan grid produk pakaian dan filter",
    features: ["Filter ukuran dan warna", "Detail produk dan galeri", "Keranjang pesanan WhatsApp"],
  },
]

const consultationLink = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
  "Halo WebCraft, saya sudah mencoba demo website dan ingin konsultasi membuat website."
)}`

export default function DemoPage() {
  return (
    <div className="bg-muted/30 pb-20 pt-24 sm:pt-28">
      <div className="container">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <Link
            href="/"
            className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke beranda
          </Link>
          <h1 className="text-balance font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Empat Demo yang Bisa Anda Coba
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Semua demo di bawah ini berjalan penuh dan bisa dipakai tanpa mendaftar. Lihat
            pratinjaunya, buka halaman demo, lalu pilih yang paling sesuai dengan kebutuhan Anda.
          </p>
        </header>

        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-4">
          {demos.map((demo) => (
            <Link
              key={demo.href}
              href={demo.href}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <div className="relative aspect-[41/20] overflow-hidden border-b border-border bg-muted">
                <Image
                  src={demo.image}
                  alt={demo.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
                />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                  {demo.kind}
                </span>
                <h2 className="mt-2 font-heading text-xl font-bold tracking-tight text-foreground">
                  {demo.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {demo.description}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-foreground">
                  {demo.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-foreground">
                  Buka demo
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <section
          aria-labelledby="demo-cta-title"
          className="mx-auto mt-12 max-w-6xl overflow-hidden rounded-2xl bg-primary px-6 py-8 text-on-primary sm:px-10 sm:py-10"
        >
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2
                id="demo-cta-title"
                className="font-heading text-2xl font-extrabold tracking-tight text-on-primary sm:text-3xl"
              >
                Butuh website seperti salah satu demo ini?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-on-primary/80 sm:text-base">
                Ceritakan kebutuhan bisnis Anda. WebCraft membantu memilih layanan, mengatur
                fitur, dan membuat website yang siap dipakai.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
              <Link
                href="/order"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-on-primary px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-on-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
              >
                Minta Penawaran
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={consultationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-on-primary/30 bg-on-primary/5 px-5 py-3 text-sm font-semibold text-on-primary transition-colors hover:bg-on-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Konsultasi via WhatsApp
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
