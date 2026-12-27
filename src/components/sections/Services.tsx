"use client"

import { useState } from "react"
import Link from "next/link"
import { Check, ChevronDown, ChevronUp, Clock, MessageSquare } from "lucide-react"
import { cn, formatRupiah } from "@/lib/utils"
import { services, type Service } from "@/data/services"
import { siteConfig } from "@/lib/site"
import { RevealObserver } from "@/components/scroll/RevealObserver"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { revealDelay } from "@/lib/reveal"

type FeatureDensity = "ringkas" | "lengkap"

const RINGKAS_FEATURE_COUNT = 5

const sharedStandards = [
  "Hosting dan SSL 1 tahun",
  "Revisi minor sesuai paket",
  "Garansi bug 30 hari",
  "Kode sumber setelah pelunasan",
  "Domain didaftarkan atas nama Anda",
]

interface ServicesProps {
  items?: Service[]
}

export function Services({ items = services }: ServicesProps) {
  const [density, setDensity] = useState<FeatureDensity>("lengkap")
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set())

  const featureCounts = items.map((service) => service.features.length)
  const uniformFeatureCount = featureCounts.every((count) => count === featureCounts[0])
    ? featureCounts[0]
    : null
  const hasExpandableFeatures = featureCounts.some((count) => count > RINGKAS_FEATURE_COUNT)

  const changeDensity = (nextDensity: FeatureDensity) => {
    setDensity(nextDensity)
    setExpandedIds(new Set())
  }

  const toggleExpanded = (serviceId: string) => {
    setExpandedIds((current) => {
      const next = new Set(current)
      if (next.has(serviceId)) next.delete(serviceId)
      else next.add(serviceId)
      return next
    })
  }

  return (
    <section
      id="services"
      data-reveal-root
      className="section-pad scroll-mt-20 bg-background"
      aria-labelledby="services-title"
    >
      <div className="container">
        <header className="mx-auto mb-9 max-w-2xl text-center sm:mb-10">
          <Badge data-scroll-reveal style={revealDelay(0)} className="mb-4">
            Layanan Kami
          </Badge>
          <h2
            id="services-title"
            data-scroll-reveal
            style={revealDelay(60)}
            className="mb-4 text-balance font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Empat cara punya website
          </h2>
          <p
            data-scroll-reveal
            style={revealDelay(120)}
            className="text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Harga dan lingkup tertulis sejak awal, dengan estimasi waktu yang jelas. Pilih paket
            yang paling dekat dengan kebutuhan Anda, atau tanya dulu lewat WhatsApp.
          </p>
        </header>

        <div
          data-scroll-reveal
          style={revealDelay(160)}
          className="mb-10 flex flex-col items-center gap-3 sm:mb-12"
        >
          {hasExpandableFeatures ? (
            <div
              role="group"
              aria-label="Tingkat detail fitur"
              className="inline-flex items-center rounded-lg border border-border bg-muted/50 p-1"
            >
              <button
                type="button"
                aria-pressed={density === "ringkas"}
                onClick={() => changeDensity("ringkas")}
                className={cn(
                  "tap-target inline-flex cursor-pointer items-center justify-center rounded-md border px-5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  density === "ringkas"
                    ? "border-border bg-background text-foreground shadow-sm ring-1 ring-ring/20"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                Ringkas
              </button>
              <button
                type="button"
                aria-pressed={density === "lengkap"}
                onClick={() => changeDensity("lengkap")}
                className={cn(
                  "tap-target relative inline-flex cursor-pointer items-center justify-center rounded-md border px-5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  density === "lengkap"
                    ? "border-border bg-background text-foreground shadow-sm ring-1 ring-ring/20"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                Lengkap
                {uniformFeatureCount ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-3 right-0 whitespace-nowrap rounded-full border border-border bg-background px-1.5 text-[0.6875rem] font-semibold leading-4 text-muted-foreground shadow-sm"
                  >
                    {uniformFeatureCount} fitur
                  </span>
                ) : null}
              </button>
            </div>
          ) : null}
          <p className="max-w-xl text-center text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Pembayaran dua tahap: uang muka sebelum pengerjaan dan pelunasan sebelum peluncuran.
            Persentase tercantum di penawaran.
          </p>
        </div>

        <ul aria-label="Paket layanan" className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4 xl:gap-4">
          {items.map((service, index) => {
            const isFeatured = service.category === "custom"
            const isExpanded = expandedIds.has(service.id)
            const canToggleFeatures = service.features.length > RINGKAS_FEATURE_COUNT
            const showAllFeatures = density === "lengkap" || isExpanded
            const visibleFeatures = showAllFeatures
              ? service.features
              : service.features.slice(0, RINGKAS_FEATURE_COUNT)
            const hiddenFeatureCount = service.features.length - RINGKAS_FEATURE_COUNT
            const featureListId = `service-features-${service.id}`
            const titleId = `service-title-${service.id}`

            return (
              <li
                key={service.id}
                data-service-row
                data-service-id={service.id}
                data-scroll-reveal
                style={revealDelay(Math.min(index, 3) * 70)}
                aria-labelledby={titleId}
                className={cn(
                  "relative row-span-4 grid grid-rows-subgrid gap-y-0 rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-md transition-shadow duration-300 hover:shadow-lg sm:p-6 xl:p-5 dark:hover:shadow-primary/10",
                  isFeatured &&
                    "border-transparent shadow-xl shadow-primary/10 ring-2 ring-primary hover:shadow-xl dark:ring-primary/80 dark:shadow-primary/15"
                )}
              >
                {isFeatured ? (
                  <span className="absolute -top-3 right-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-on-primary shadow-sm">
                    Mulai dari
                  </span>
                ) : null}

                <div className="flex flex-col">
                  <h3
                    id={titleId}
                    className="font-heading text-2xl font-bold leading-tight tracking-tight text-foreground xl:text-xl"
                  >
                    {service.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {service.shortDescription}
                  </p>
                  <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted-foreground">
                    <span className="font-semibold text-foreground/80">Cocok untuk </span>
                    {service.fitFor}
                  </p>
                </div>

                <div className="mt-4 border-t border-border pt-4">
                  <p className="pricing-card__price service-row__price whitespace-nowrap font-heading text-3xl font-extrabold leading-none tracking-tight text-foreground xl:text-[1.75rem]">
                    {formatRupiah(service.price)}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {service.startsFrom
                      ? "Harga awal, final sesuai lingkup proyek"
                      : "Sekali bayar, sesuai lingkup paket"}
                  </p>
                  <p className="pricing-card__meta service-row__meta mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {service.startsFrom
                      ? "Estimasi sesuai lingkup"
                      : `Estimasi ${service.timeline}`}
                  </p>
                </div>

                <div className="mt-5 flex flex-col">
                  <h4 className="mb-1.5 text-sm font-semibold text-foreground/80">
                    Fitur utama
                  </h4>
                  <ul id={featureListId} className="space-y-0.5">
                    {visibleFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="pricing-card__feature service-row__feature flex items-start gap-2.5 py-1"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span className="text-[0.8125rem] leading-snug text-foreground">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {density === "ringkas" && canToggleFeatures ? (
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={featureListId}
                      onClick={() => toggleExpanded(service.id)}
                      className="mt-2 inline-flex min-h-10 cursor-pointer items-center gap-1.5 self-start rounded-md text-xs font-semibold text-accent underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                    >
                      {isExpanded ? "Tutup fitur" : `+ ${hiddenFeatureCount} fitur lainnya`}
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  ) : null}
                </div>

                <div className="mt-5 flex flex-col gap-1">
                  <Button
                    asChild
                    size="lg"
                    variant={isFeatured ? "default" : "ghost"}
                    className={cn(
                      "w-full px-4 text-sm focus-visible:ring-offset-card",
                      isFeatured
                        ? "shadow-lg shadow-primary/20 hover:shadow-primary/25 dark:shadow-primary/25"
                        : "border border-border bg-muted/60 text-foreground shadow-none hover:bg-muted"
                    )}
                  >
                    <Link href={`/order?service=${service.id}`}>{service.ctaText}</Link>
                  </Button>
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                      `Halo WebCraft, saya ingin tanya paket ${service.name}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    Tanya via WhatsApp
                    <span className="sr-only"> tentang {service.name}</span>
                  </a>
                </div>
              </li>
            )
          })}
        </ul>

        <p
          data-scroll-reveal
          style={revealDelay(200)}
          className="mx-auto mt-6 max-w-4xl text-balance text-center text-xs leading-relaxed text-muted-foreground sm:text-sm"
        >
          Catatan: Seluruh paket sudah termasuk domain & hosting tahun pertama. Penambahan
          fitur di luar lingkup paket dan revisi tambahan akan dikenakan biaya terpisah.
        </p>

        <div
          data-scroll-reveal
          style={revealDelay(220)}
          className="mx-auto mt-12 max-w-6xl border-t border-border pt-8 sm:mt-14"
        >
          <p className="text-center text-sm font-semibold text-foreground">
            Berlaku untuk semua paket
          </p>
          <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5">
            {sharedStandards.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check
                  className="h-4 w-4 shrink-0 text-accent"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <RevealObserver />
    </section>
  )
}
