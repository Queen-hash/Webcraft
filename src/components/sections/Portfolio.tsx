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

/** Track berisi dua salinan daftar supaya gulir berulang terlihat mulus. */
const marqueeItems = [...portfolioItems, ...portfolioItems]

const AUTO_SCROLL_LOOP_MS = 48_000
const TOUCH_RESUME_DELAY_MS = 1_400
const DRAG_THRESHOLD_PX = 6

export function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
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

  useEffect(() => {
    const carousel = carouselRef.current
    const track = trackRef.current
    if (!carousel || !track) return

    let frame = 0
    let loopWidth = 0
    let position = carousel.scrollLeft
    let lastTime = performance.now()
    let hovered = false
    let focused = false
    let touching = false
    let dragging = false
    let inView = true
    let pageHidden = typeof document !== "undefined" ? document.hidden : false
    let dragPointerId: number | null = null
    let dragStartX = 0
    let dragStartLeft = 0
    let suppressClick = false
    let resumeTimer: ReturnType<typeof setTimeout> | undefined

    const autoScrollEnabled =
      !reducedMotion && !window.matchMedia("(max-width: 640px)").matches

    const shouldTick = () =>
      autoScrollEnabled &&
      inView &&
      !pageHidden &&
      !hovered &&
      !focused &&
      !touching &&
      !dragging &&
      loopWidth > 0

    const stopLoop = () => {
      if (frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
    }

    const measure = () => {
      const first = track.children[0] as HTMLElement | undefined
      const fifth = track.children[portfolioItems.length] as HTMLElement | undefined
      loopWidth = first && fifth ? fifth.offsetLeft - first.offsetLeft : 0
    }

    const tick = (now: number) => {
      frame = 0
      if (!shouldTick()) return

      const elapsed = Math.min(now - lastTime, 64)
      lastTime = now
      const actual = carousel.scrollLeft

      if (Math.abs(actual - position) > 1.5) position = actual
      position += (loopWidth / AUTO_SCROLL_LOOP_MS) * elapsed
      while (position >= loopWidth) position -= loopWidth
      carousel.scrollLeft = position

      frame = requestAnimationFrame(tick)
    }

    const syncLoop = () => {
      if (!shouldTick()) {
        stopLoop()
        return
      }
      if (!frame) {
        position = carousel.scrollLeft
        lastTime = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }

    const handlePointerEnter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") {
        hovered = true
        syncLoop()
      }
    }

    const handlePointerLeave = (event: PointerEvent) => {
      if (event.pointerType === "mouse") {
        hovered = false
        syncLoop()
      }
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse") {
        hovered = true
        syncLoop()
        if (event.button !== 0) return
        dragPointerId = event.pointerId
        dragStartX = event.clientX
        dragStartLeft = carousel.scrollLeft
        return
      }

      touching = true
      if (resumeTimer) clearTimeout(resumeTimer)
      syncLoop()
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (dragPointerId !== event.pointerId || (event.buttons & 1) === 0) return

      const deltaX = event.clientX - dragStartX
      if (!dragging && Math.abs(deltaX) > DRAG_THRESHOLD_PX) {
        dragging = true
        carousel.dataset.dragging = "true"
        syncLoop()
        if (!carousel.hasPointerCapture(event.pointerId)) {
          carousel.setPointerCapture(event.pointerId)
        }
      }

      if (!dragging) return

      event.preventDefault()
      carousel.scrollLeft = dragStartLeft - deltaX
    }

    const handlePointerUp = (event: PointerEvent) => {
      if (dragPointerId === event.pointerId) {
        dragPointerId = null
        if (dragging) {
          dragging = false
          delete carousel.dataset.dragging
          if (carousel.hasPointerCapture(event.pointerId)) {
            carousel.releasePointerCapture(event.pointerId)
          }
          // Drag tidak boleh ikut memicu klik pada tautan "Buka demo".
          suppressClick = true
          window.setTimeout(() => {
            suppressClick = false
          }, 0)
        }
        syncLoop()
      }

      if (event.pointerType !== "mouse") {
        if (resumeTimer) clearTimeout(resumeTimer)
        resumeTimer = setTimeout(() => {
          touching = false
          resumeTimer = undefined
          syncLoop()
        }, TOUCH_RESUME_DELAY_MS)
      }
    }

    const handlePointerCancel = (event: PointerEvent) => {
      handlePointerUp(event)
    }

    const handleClickCapture = (event: MouseEvent) => {
      if (!suppressClick) return
      event.preventDefault()
      event.stopPropagation()
      suppressClick = false
    }

    const handleFocusIn = () => {
      focused = true
      syncLoop()
    }

    const handleFocusOut = (event: FocusEvent) => {
      if (!carousel.contains(event.relatedTarget as Node | null)) {
        focused = false
        syncLoop()
      }
    }

    const handleDragStart = (event: DragEvent) => {
      event.preventDefault()
    }

    const handleVisibilityChange = () => {
      pageHidden = document.hidden
      syncLoop()
    }

    const resizeObserver =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => {
        measure()
        syncLoop()
      })
    const intersectionObserver =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries) => {
              inView = entries.some((entry) => entry.isIntersecting)
              syncLoop()
            },
            { threshold: 0.05 }
          )

    if (autoScrollEnabled) {
      measure()
      resizeObserver?.observe(track)
      intersectionObserver?.observe(carousel)
      window.addEventListener("resize", measure)
      document.addEventListener("visibilitychange", handleVisibilityChange)
      syncLoop()
    }

    carousel.addEventListener("pointerenter", handlePointerEnter)
    carousel.addEventListener("pointerleave", handlePointerLeave)
    carousel.addEventListener("pointerdown", handlePointerDown)
    carousel.addEventListener("pointermove", handlePointerMove)
    carousel.addEventListener("pointerup", handlePointerUp)
    carousel.addEventListener("pointercancel", handlePointerCancel)
    carousel.addEventListener("click", handleClickCapture, true)
    carousel.addEventListener("dragstart", handleDragStart)
    carousel.addEventListener("focusin", handleFocusIn)
    carousel.addEventListener("focusout", handleFocusOut)

    return () => {
      stopLoop()
      if (resumeTimer) clearTimeout(resumeTimer)
      resizeObserver?.disconnect()
      intersectionObserver?.disconnect()
      delete carousel.dataset.dragging
      window.removeEventListener("resize", measure)
      document.removeEventListener("visibilitychange", handleVisibilityChange)
      carousel.removeEventListener("pointerenter", handlePointerEnter)
      carousel.removeEventListener("pointerleave", handlePointerLeave)
      carousel.removeEventListener("pointerdown", handlePointerDown)
      carousel.removeEventListener("pointermove", handlePointerMove)
      carousel.removeEventListener("pointerup", handlePointerUp)
      carousel.removeEventListener("pointercancel", handlePointerCancel)
      carousel.removeEventListener("click", handleClickCapture, true)
      carousel.removeEventListener("dragstart", handleDragStart)
      carousel.removeEventListener("focusin", handleFocusIn)
      carousel.removeEventListener("focusout", handleFocusOut)
    }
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
            Semua demo di bawah ini berjalan penuh dan bisa dibuka tanpa mendaftar. Geser untuk
            melihat lainnya; gulir otomatis berhenti saat Anda mengarahkan kursor atau menyentuh
            kartu.
          </p>
        </header>

        <div
          ref={carouselRef}
          data-portfolio-carousel
          className="portfolio-marquee no-scrollbar group relative overflow-x-auto overflow-y-hidden overscroll-x-contain focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          role="region"
          aria-roledescription="carousel"
          aria-label="Contoh website"
          tabIndex={0}
        >
          <div
            ref={trackRef}
            data-portfolio-track
            className="flex w-max items-stretch gap-4 sm:gap-6"
          >
            {marqueeItems.map((item, index) => {
              const duplicate = index >= portfolioItems.length
              return (
                <Card
                  key={`${item.id}-${index}`}
                  aria-hidden={duplicate ? "true" : undefined}
                  className="group/card relative flex w-[78vw] shrink-0 flex-col overflow-hidden sm:w-[46vw] lg:w-[calc((100vw-8rem)/3)] xl:w-95"
                >
                  <div className="relative aspect-41/20 overflow-hidden bg-muted">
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
                      <Link
                        href={demoLinks[item.id]!}
                        tabIndex={duplicate ? -1 : undefined}
                        className="after:absolute after:inset-0 after:content-['']"
                      >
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
