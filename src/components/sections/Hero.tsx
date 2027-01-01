"use client"

import { Fragment, useEffect, useRef } from "react"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useReducedMotion } from "@/hooks/useReducedMotion"
import { ArrowRight, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site"

gsap.registerPlugin(ScrollTrigger)

const proofPoints = [
  { term: "4 demo", detail: "Bisa Anda coba sekarang" },
  { term: "Garansi bug", detail: "30 hari setelah peluncuran" },
  { term: "Kode sumber", detail: "Milik Anda setelah pelunasan" },
]

const lightTrails = ["16%", "50%", "84%"]

const heroWords = [
  { text: "Website" },
  { text: "Profesional", accent: true },
  { text: "untuk" },
  { text: "Bisnis" },
  { text: "Anda" },
]

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return

    const ctx = gsap.context(() => {
      const hero = heroRef.current!
      const items = hero.querySelectorAll("[data-hero-item]")

      // Keep above-the-fold SSR copy visible from first paint to avoid hydration flash / LCP delay.
      gsap.fromTo(
        items,
        { y: 12 },
        {
          y: 0,
          duration: 0.45,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform",
        }
      )

      gsap.to(hero.querySelector("[data-parallax-lines]"), {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })

      gsap.to(hero.querySelector("[data-parallax-bg]"), {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
    }, heroRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      ref={heroRef}
      id="hero"
      className="hero-section relative flex min-h-svh items-center overflow-hidden pt-16"
      aria-labelledby="hero-title"
    >
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div
        data-parallax-lines
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {lightTrails.map((top, index) => (
          <div key={top} className="absolute inset-x-0 h-24" style={{ top }}>
            <div
              className={`hero-line w-full${index % 2 === 1 ? " hero-line-reverse" : ""}`}
            />
          </div>
        ))}
      </div>

      <div data-parallax-bg className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="hero-orb-primary absolute -right-24 -top-32 h-80 w-80 rounded-full blur-3xl sm:h-120 sm:w-120" />
        <div className="hero-orb-accent absolute -bottom-40 -left-24 h-80 w-80 rounded-full blur-3xl sm:h-120 sm:w-120" />
      </div>

      <div className="container relative py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="relative isolate">
            <div
              className="hero-copy-halo pointer-events-none absolute -inset-8 -z-10"
              aria-hidden="true"
            />
            <h1
              id="hero-title"
              className="mb-5 text-balance font-heading text-[2rem] font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              {heroWords.map((word, index) => (
                <Fragment key={word.text}>
                  <span
                    className={`hero-word${word.accent ? " text-primary" : ""}`}
                    style={{ animationDelay: `${index * 55 + 80}ms` }}
                  >
                    {word.text}
                  </span>
                  {index < heroWords.length - 1 ? " " : null}
                </Fragment>
              ))}
            </h1>

            <p
              data-hero-item
              className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:mb-10 sm:text-lg"
            >
              Kami membangun company profile, landing page, katalog produk, dan pengembangan khusus
              yang responsif di HP serta terhubung ke WhatsApp. Estimasi waktu dan biaya disepakati
              sebelum proyek dimulai.
            </p>
          </div>

          <div
            data-hero-item
            className="mx-auto flex max-w-md flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center sm:gap-4"
          >
            <Button asChild size="xl" className="w-full sm:w-auto">
              <Link href="/order">
                Minta Penawaran
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl" className="w-full sm:w-auto">
              <a
                href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                  "Halo WebCraft, saya mau konsultasi membuat website"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
                Konsultasi via WhatsApp
              </a>
            </Button>
          </div>

          <dl
            data-hero-item
            className="mx-auto mt-12 grid max-w-xl grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card py-4 sm:mt-14 sm:py-5"
          >
            {proofPoints.map((point) => (
              <div key={point.term} className="flex flex-col gap-1 px-2 text-center sm:px-4">
                <dt className="font-heading text-[0.8125rem] font-bold leading-tight text-foreground sm:text-base">
                  {point.term}
                </dt>
                <dd className="text-balance text-xs leading-snug text-muted-foreground">{point.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
