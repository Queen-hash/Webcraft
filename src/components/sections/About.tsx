import Link from "next/link"
import { ArrowUpRight, FileCheck2, LayoutTemplate, MonitorPlay } from "lucide-react"
import { WebcraftHeroLogo } from "@/components/brand/WebcraftHeroLogo"
import { RevealObserver } from "@/components/scroll/RevealObserver"
import { Badge } from "@/components/ui/badge"
import { revealDelay } from "@/lib/reveal"

const checks = [
  {
    href: "#services",
    title: "Layanan & Harga",
    body: "Detail fitur, estimasi waktu, dan harga transparan untuk paket Company Profile, Landing Page, Katalog Produk, dan Pengembangan Khusus.",
    icon: LayoutTemplate,
  },
  {
    href: "/demo",
    title: "Buka Empat Demo",
    body: "Coba langsung demo properti, kafe, SaaS, dan katalog di browser untuk menilai tampilan serta alurnya.",
    icon: MonitorPlay,
  },
  {
    href: "/terms",
    title: "Syarat & Ketentuan",
    body: "Ruang lingkup pekerjaan, ketentuan pembayaran, batas revisi, dan garansi bug dijelaskan tertulis di awal sebelum kamu membayar.",
    icon: FileCheck2,
  },
] as const

export function About() {
  return (
    <section
      id="about"
      data-reveal-root
      className="section-pad scroll-mt-20 bg-background"
      aria-labelledby="about-title"
    >
      <div className="container">
        <header className="relative mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <Badge data-scroll-reveal style={revealDelay(0)} className="mb-4">
            Tentang Kami
          </Badge>
          <h2
            id="about-title"
            data-scroll-reveal
            style={revealDelay(70)}
            className="text-balance font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Punya Rumah Sendiri di Internet
          </h2>
          <p
            data-scroll-reveal
            style={revealDelay(140)}
            className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Algoritma media sosial bisa berubah sewaktu-waktu dan bikin jangkauan konten
            turun drastis. Website bikin usaha kecil punya aset digital sendiri. Domain
            terdaftar atas nama kamu, dan akses penuh ke kode sumber setelah pelunasan.
          </p>
          <span
            aria-hidden="true"
            data-reveal-line
            style={revealDelay(220)}
            className="pointer-events-none absolute inset-x-0 -bottom-6 h-px bg-border sm:-bottom-7"
          />
        </header>

        <div className="mx-auto flex max-w-5xl flex-col gap-10 lg:flex-row lg:items-center lg:justify-center lg:gap-12">
          <div className="mx-auto flex w-full max-w-md items-center justify-center lg:mx-0 lg:w-96 lg:shrink-0">
            <WebcraftHeroLogo />
          </div>

          <div className="mx-auto w-full max-w-md lg:mx-0 lg:max-w-120">
            <h3
              data-scroll-reveal
              style={revealDelay(0)}
              className="text-balance font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-[1.75rem]"
            >
              Kualitas Terlihat dari Hasilnya, Bukan Sekadar Klaim
            </h3>
            <p
              data-scroll-reveal
              style={revealDelay(70)}
              className="mt-3 max-w-[46ch] text-pretty text-base leading-relaxed text-foreground"
            >
              Setiap proyek kami kerjakan dengan standar yang jelas dan terukur. 
              Lihat langsung contoh tampilan, 
              estimasi pengerjaan, dan ketentuan lengkapnya di bawah ini.
            </p>

            <ul className="mt-7 space-y-5">
              {checks.map((item, index) => {
                const Icon = item.icon

                return (
                  <li key={item.href} data-scroll-reveal style={revealDelay(120 + index * 80)}>
                    <Link href={item.href} className="group flex items-start gap-4 py-1">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-start justify-between gap-3">
                          <span className="font-heading text-base font-bold leading-snug text-foreground underline-offset-4 group-hover:underline">
                            {item.title}
                          </span>
                          <ArrowUpRight
                            className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                            aria-hidden="true"
                          />
                        </span>{" "}
                        <span className="mt-1 block text-pretty text-sm leading-relaxed text-muted-foreground">
                          {item.body}
                        </span>
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
      <RevealObserver />
    </section>
  )
}
