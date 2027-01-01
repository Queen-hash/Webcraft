"use client"

import { Fragment, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowRight, ArrowUp, Mail, MessageCircle } from "lucide-react"
import { useReducedMotion } from "@/hooks/useReducedMotion"
import { siteConfig } from "@/lib/site"

gsap.registerPlugin(ScrollTrigger)

const marqueeItems = [
  "Company Profile",
  "Landing Page",
  "Katalog Produk",
  "Pengembangan Khusus",
  "Desain Responsif",
  "Terintegrasi WhatsApp",
]

const footerNav = [
  { label: "Tentang", href: "/#about" },
  { label: "Layanan", href: "/#services" },
  { label: "Proses Kerja", href: "/#process" },
  { label: "Contoh Website", href: "/#portfolio" },
  { label: "Komitmen", href: "/#commitments" },
  { label: "FAQ", href: "/#faq" },
]

const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
  "Halo WebCraft, saya mau konsultasi membuat website"
)}`

function MarqueeStar() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3 w-3 shrink-0 text-accent/70"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0c.7 6.6 4.7 10.6 12 12-7.3 1.4-11.3 5.4-12 12-.7-6.6-4.7-10.6-12-12C7.3 10.6 11.3 6.6 12 0Z" />
    </svg>
  )
}

function MarqueeGroup() {
  return (
    <div className="flex shrink-0 items-center gap-5 px-2.5 md:gap-12 md:px-6">
      {marqueeItems.map((item) => (
        <Fragment key={item}>
          <span>{item}</span>
          <MarqueeStar />
        </Fragment>
      ))}
    </div>
  )
}

export function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const giantRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const pathname = usePathname()

  useEffect(() => {
    const footer = footerRef.current
    if (!footer) return

    const ctx = gsap.context(() => {
      if (reducedMotion) return

      if (giantRef.current) {
        gsap.fromTo(
          giantRef.current,
          { y: "10vh", scale: 0.8, opacity: 0 },
          {
            y: "0vh",
            scale: 1,
            opacity: 1,
            ease: "power1.out",
            scrollTrigger: {
              trigger: footer,
              start: "top 95%",
              end: "bottom bottom",
              scrub: 1,
            },
          }
        )
      }

      const revealItems = [
        headingRef.current,
        subRef.current,
        ctaRef.current,
      ].filter((item): item is HTMLHeadingElement | HTMLParagraphElement | HTMLDivElement =>
        item !== null
      )
      if (revealItems.length > 0) {
        gsap.fromTo(
          revealItems,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: footer,
              start: "top 92%",
              once: true,
            },
          }
        )
      }

      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches
      if (!finePointer) return

      const magnets = Array.from(footer.querySelectorAll<HTMLElement>("[data-magnetic]"))
      const cleanups = magnets.map((el) => {
        const move = (event: MouseEvent) => {
          const rect = el.getBoundingClientRect()
          const relX = event.clientX - rect.left - rect.width / 2
          const relY = event.clientY - rect.top - rect.height / 2
          gsap.to(el, {
            x: relX * 0.35,
            y: relY * 0.35,
            rotationX: -relY * 0.1,
            rotationY: relX * 0.1,
            scale: 1.04,
            transformPerspective: 700,
            ease: "power2.out",
            duration: 0.4,
          })
        }
        const leave = () => {
          gsap.to(el, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            ease: "elastic.out(1, 0.3)",
            duration: 1.2,
          })
        }
        el.addEventListener("mousemove", move)
        el.addEventListener("mouseleave", leave)
        return () => {
          el.removeEventListener("mousemove", move)
          el.removeEventListener("mouseleave", leave)
        }
      })

      return () => {
        cleanups.forEach((cleanup) => cleanup())
      }
    }, footer)

    return () => ctx.revert()
  }, [reducedMotion, pathname])

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" })
  }

  return (
    <footer
      ref={footerRef}
      className="webcraft-footer relative isolate -mt-8 bg-background text-foreground"
      role="contentinfo"
    >
      <div className="webcraft-footer-panel relative flex w-full flex-col justify-between overflow-hidden">
        {/* Latar dekoratif: aurora, grid, dan teks raksasa */}
        <div className="webcraft-footer-aurora" aria-hidden="true" />
        <div className="webcraft-footer-grid" aria-hidden="true" />
        <div
          ref={giantRef}
          className="webcraft-footer-giant pointer-events-none absolute inset-x-0 bottom-[-4vh] z-0 select-none text-center whitespace-nowrap md:bottom-[-5vh]"
          aria-hidden="true"
        >
          WEBCRAFT
        </div>

        {/* Pita layanan miring */}
        <div
          className="webcraft-footer-marquee pointer-events-none absolute left-0 top-28 z-10 w-full -rotate-2 scale-110 overflow-hidden border-y border-border/60 bg-background/60 py-2.5 shadow-2xl backdrop-blur-md md:top-32 md:py-3.5 2xl:top-36"
          aria-hidden="true"
        >
          <div className="webcraft-footer-marquee-track flex w-max items-center font-heading text-[11px] font-bold uppercase tracking-[0.22em] text-muted-foreground md:text-sm md:tracking-[0.3em]">
            <MarqueeGroup />
            <MarqueeGroup />
          </div>
        </div>

        {/* Ajakan utama */}
        <div className="relative z-10 mx-auto mt-44 flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-5 pb-6 md:mt-56 md:px-6">
          <div className="flex w-full flex-col items-center text-center">
            <h2
              ref={headingRef}
              className="webcraft-footer-heading max-w-5xl text-balance font-heading text-[2rem] font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl 2xl:text-7xl"
            >
              Siap membangun website?
            </h2>
            <p
              ref={subRef}
              className="mt-4 max-w-xl text-balance text-sm leading-relaxed text-muted-foreground md:mt-5 md:text-base"
            >
              Ceritakan kebutuhan website Anda. Kami bantu siapkan estimasi sebelum proyek dimulai.
            </p>

            <div
              ref={ctaRef}
              className="mt-6 flex w-full flex-col items-center gap-3 md:mt-9 md:gap-6"
            >
              <div className="flex flex-wrap items-center justify-center gap-2.5 md:gap-4">
                <Link
                  href="/order"
                  data-magnetic
                  className="webcraft-footer-pill group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 font-heading text-sm font-bold text-foreground md:min-h-14 md:gap-3 md:px-10 md:py-5 md:text-base"
                >
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-muted-foreground md:h-5 md:w-5"
                    aria-hidden="true"
                  />
                  Minta Penawaran
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-magnetic
                  className="webcraft-footer-pill group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 font-heading text-sm font-bold text-foreground md:min-h-14 md:gap-3 md:px-10 md:py-5 md:text-base"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-muted-foreground md:h-5 md:w-5"
                    aria-hidden="true"
                  />
                  Konsultasi via WhatsApp
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4">
                <Link
                  href="/privacy"
                  data-magnetic
                  className="webcraft-footer-pill inline-flex min-h-11 items-center justify-center rounded-full px-3.5 py-2 text-xs font-medium text-muted-foreground md:px-6 md:py-3 md:text-sm"
                >
                  Kebijakan Privasi
                </Link>
                <Link
                  href="/terms"
                  data-magnetic
                  className="webcraft-footer-pill inline-flex min-h-11 items-center justify-center rounded-full px-3.5 py-2 text-xs font-medium text-muted-foreground md:px-6 md:py-3 md:text-sm"
                >
                  Syarat dan Ketentuan
                </Link>
                <a
                  href={`mailto:${siteConfig.email}`}
                  data-magnetic
                  className="webcraft-footer-pill inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-muted-foreground md:px-6 md:py-3 md:text-sm"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 md:h-4 md:w-4" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </div>

              <nav aria-label="Navigasi footer" className="mt-1 md:mt-2">
                <ul
                  className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-medium text-muted-foreground md:gap-x-6 md:text-[13px]"
                  role="list"
                >
                  {footerNav.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </div>

        {/* Bilah bawah */}
        <div className="relative z-20 grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-4 px-5 pb-6 md:flex md:flex-row md:items-center md:justify-between md:gap-6 md:px-10 md:pb-8">
          <div className="order-2 flex min-w-0 items-center gap-3 md:order-1">
            <Link
              href="/"
              aria-label="WebCraft, beranda"
              className="inline-flex shrink-0 items-center gap-1.5 font-heading text-sm font-bold tracking-tight text-foreground md:gap-2 md:text-base"
            >
              <Image
                src="/images/logo-mark-light.png"
                alt=""
                width={313}
                height={360}
                className="h-7 w-auto shrink-0 dark:hidden md:h-8"
              />
              <Image
                src="/images/logo-mark-dark.png"
                alt=""
                width={313}
                height={360}
                className="hidden h-7 w-auto shrink-0 dark:block md:h-8"
              />
              <span>WebCraft</span>
            </Link>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground md:text-xs">
              © WebCraft
              <span className="hidden md:inline">. Jakarta, Indonesia</span>
            </p>
          </div>

          
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Kembali ke atas"
            data-magnetic
            className="webcraft-footer-pill group order-3 inline-flex h-11 w-11 shrink-0 items-center justify-center justify-self-end rounded-full text-muted-foreground md:h-12 md:w-12"
          >
            <ArrowUp
              className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  )
}
