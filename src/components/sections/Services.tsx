"use client"

import Link from "next/link"
import { Check, Clock, MessageSquare } from "lucide-react"
import { formatRupiah } from "@/lib/utils"
import { services, type Service } from "@/data/services"
import { siteConfig } from "@/lib/site"
import { RevealObserver } from "@/components/scroll/RevealObserver"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { revealDelay } from "@/lib/reveal"

interface ServicesProps {
  items?: Service[]
}

export function Services({ items = services }: ServicesProps) {
  return (
    <section
      id="services"
      data-reveal-root
      className="section-pad scroll-mt-20 bg-background"
      aria-labelledby="services-title"
    >
      <div className="container">
        <header className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <Badge data-scroll-reveal style={revealDelay(0)} className="mb-4">
            Layanan Kami
          </Badge>
          <h2
            id="services-title"
            data-scroll-reveal
            style={revealDelay(60)}
            className="mb-4 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Empat cara punya website
          </h2>
          <p
            data-scroll-reveal
            style={revealDelay(120)}
            className="text-base text-muted-foreground sm:text-lg"
          >
            Harga tetap, lingkup tertulis, dan estimasi waktu yang jelas. Pilih yang paling dekat
            dengan kebutuhan Anda, atau tanya dulu lewat WhatsApp.
          </p>
        </header>

        <ol className="service-list">
          {items.map((service, index) => {
            const isDark = service.id === "custom"
            return (
              <li
                key={service.id}
                data-service-row
                data-service-id={service.id}
                data-scroll-reveal
                style={revealDelay(Math.min(index, 3) * 70)}
                className={`service-row${isDark ? " service-row--dark" : ""}`}
              >
                <div className="service-row__head">
                  <div className="service-row__intro">
                    <h3 className="service-row__name">{service.name}</h3>
                    <p className="service-row__promise">{service.shortDescription}</p>
                    <p className="service-row__fit">
                      <span className="service-row__fit-label">Cocok untuk</span>
                      {service.fitFor}
                    </p>
                  </div>

                  <div className="service-row__buy">
                    <p className="service-row__price">
                      {service.startsFrom ? (
                        <span className="service-row__from">Mulai dari</span>
                      ) : null}
                      {formatRupiah(service.price)}
                    </p>
                    <p className="service-row__meta">
                      <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      Estimasi {service.timeline}
                    </p>

                    <div className="service-row__actions">
                      <Button
                        asChild
                        size="lg"
                        variant={isDark ? "secondary" : "default"}
                        className={`service-row__cta w-full sm:w-auto${isDark ? " service-row__cta--invert" : ""}`}
                      >
                        <Link href={`/order?service=${service.id}`}>{service.ctaText}</Link>
                      </Button>
                      <a
                        href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                          `Halo WebCraft, saya ingin tanya paket ${service.name}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="service-row__wa"
                      >
                        <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                        Tanya via WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                <ul className="service-row__features">
                  {service.features.map((feature) => (
                    <li key={feature} className="service-row__feature">
                      <span className="service-row__check" aria-hidden="true">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ol>
      </div>
      <RevealObserver />
    </section>
  )
}
