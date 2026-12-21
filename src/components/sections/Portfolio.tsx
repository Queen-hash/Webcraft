"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useReducedMotion } from "@/hooks/useReducedMotion"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Eye } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

interface PortfolioItem {
  id: string
  title: string
  category: string
  description: string
  image: string
  tags: string[]
}

const demoLinks: Record<string, string> = {
  property: "/demo/property",
  cafe: "/demo/cafe",
  saas: "/demo/saas",
  ecommerce: "/demo/katalog",
}

const portfolioItems: PortfolioItem[] = [
  {
    id: "property",
    title: "Company Profile Properti",
    category: "Company Profile",
    description: "Platform listing properti dengan filter lokasi dan harga, tombol WhatsApp per unit, galeri foto, dan integrasi Google Maps.",
    image: "/images/property.webp",
    tags: ["Listing", "Filter", "WhatsApp", "Maps"],
  },
  {
    id: "cafe",
    title: "Landing Page Kafe & Restoran",
    category: "Landing Page",
    description: "Menu digital, sistem reservasi via WhatsApp, integrasi Google Maps, galeri makanan, dan sistem pesan antar.",
    image: "/images/cafe.webp",
    tags: ["Menu Digital", "Reservasi", "Delivery", "Maps"],
  },
  {
    id: "saas",
    title: "Dashboard Admin SaaS",
    category: "Pengembangan Khusus",
    description: "Antarmuka admin dengan ringkasan transaksi, grafik, tabel yang bisa difilter, ekspor CSV, dan akses multi-peran.",
    image: "/images/saas.webp",
    tags: ["Dashboard", "Analytics", "Export", "Multi-user"],
  },
  {
    id: "ecommerce",
    title: "Katalog Fashion & Aksesoris",
    category: "Katalog Produk",
    description: "Filter kategori, varian warna/ukuran, keranjang WhatsApp, dan detail produk dengan galeri.",
    image: "/images/katalog.webp",
    tags: ["Varian", "Filter", "Keranjang", "Galeri"],
  },
]

/** Track berisi dua salinan daftar supaya loop terlihat mulus. */
const marqueeItems = [...portfolioItems, ...portfolioItems]

export function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return

    const ctx = gsap.context(() => {
      const section = sectionRef.current!
      const heading = section.querySelectorAll("[data-portfolio-heading]")
      const track = section.querySelector("[data-portfolio-track]")

      gsap.set(heading, { opacity: 0, y: 16 })
      gsap.set(track, { opacity: 0, y: 20 })

      gsap.to(heading, {
        opacity: 1,
        y: 0,
        duration: 0.45,
        stagger: 0.07,
        ease: "power2.out",
        scrollTrigger: { trigger: section, start: "top 82%", once: true },
      })

      gsap.to(track, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        delay: 0.08,
        ease: "power2.out",
        scrollTrigger: { trigger: section, start: "top 78%", once: true },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="section-pad scroll-mt-20 bg-background"
      aria-labelledby="portfolio-title"
    >
      <div className="container">
        <header className="mx-auto mb-14 max-w-2xl text-center sm:mb-16">
          <Badge data-portfolio-heading className="mb-4">
            Contoh Website
          </Badge>
          <h2
            id="portfolio-title"
            data-portfolio-heading
            className="mb-4 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Empat Demo yang Bisa Anda Coba
          </h2>
          <p data-portfolio-heading className="text-base text-muted-foreground sm:text-lg">
            Semua demo di bawah ini berjalan penuh dan bisa dibuka tanpa mendaftar. Arahkan kursor
            atau sentuh untuk menghentikan gulirannya.
          </p>
        </header>

        <div
          data-portfolio-carousel
          className="portfolio-marquee group relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          role="region"
          aria-roledescription="carousel"
          aria-label="Contoh website"
          tabIndex={0}
        >
          <div
            data-portfolio-track
            className="portfolio-marquee-track flex w-max items-stretch gap-4 sm:gap-6"
          >
            {marqueeItems.map((item, index) => {
              const duplicate = index >= portfolioItems.length
              return (
                <Card
                  key={`${item.id}-${index}`}
                  aria-hidden={duplicate ? "true" : undefined}
                  inert={duplicate ? true : undefined}
                  className="group/card flex w-[78vw] shrink-0 flex-col overflow-hidden sm:w-[46vw] lg:w-[calc((100vw-8rem)/3)] xl:w-[380px]"
                >
                  <div className="relative aspect-[41/20] overflow-hidden bg-muted">
                    <Image
                      src={item.image}
                      alt={duplicate ? "" : `Pratinjau ${item.title}`}
                      fill
                      sizes="(min-width: 1280px) 380px, (min-width: 1024px) 33vw, 78vw"
                      className="portfolio-preview object-cover object-center"
                    />
                    <span className="absolute bottom-3 left-3 rounded-md bg-primary px-2 py-1 text-[0.65rem] font-semibold text-on-primary">
                      Demo interaktif
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-2 p-4 sm:gap-3 sm:p-5 lg:p-6">
                    <span className="inline-flex w-fit items-center rounded-full bg-primary/10 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-primary">
                      {item.category}
                    </span>
                    <h3 className="font-heading text-base font-bold leading-tight text-foreground sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="line-clamp-4 flex-1 text-sm leading-relaxed text-muted-foreground sm:line-clamp-none">
                      {item.description}
                    </p>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-border bg-muted px-2 py-0.5 text-[0.7rem] text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Button asChild variant="outline" className="mt-3 w-full">
                      <Link href={demoLinks[item.id]!} tabIndex={duplicate ? -1 : undefined}>
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        Buka demo
                      </Link>
                    </Button>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
