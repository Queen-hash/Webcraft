"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import {
  Bath,
  BedDouble,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  MessageCircle,
  RotateCcw,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  locationOptions,
  priceOptions,
  properties,
  whatsappLink,
  type Property,
} from "@/data/demo-property"

const selectClass =
  "h-11 w-full cursor-pointer rounded-xl border-2 border-border bg-background px-3 text-sm font-medium text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"

const specClass = "inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground"

export function PropertyDemo() {
  const [location, setLocation] = useState("all")
  const [price, setPrice] = useState("all")
  const [selectedId, setSelectedId] = useState(properties[0].id)
  const [active, setActive] = useState<Property | null>(null)
  const [photoIndex, setPhotoIndex] = useState(0)

  const visible = useMemo(() => {
    const range = priceOptions.find((option) => option.value === price)
    const min = range?.min ?? 0
    const max = range?.max ?? Infinity

    return properties.filter((property) => {
      const matchLocation = location === "all" || property.locationKey === location
      const matchPrice = property.price >= min && property.price < max
      return matchLocation && matchPrice
    })
  }, [location, price])

  const selected = visible.find((property) => property.id === selectedId) ?? visible[0] ?? properties[0]
  const mapSrc = `https://www.google.com/maps?q=${selected.lat},${selected.lng}&z=15&output=embed`

  const reset = () => {
    setLocation("all")
    setPrice("all")
    setSelectedId(properties[0].id)
  }

  const openDetail = (property: Property) => {
    setPhotoIndex(0)
    setActive(property)
  }

  const stepPhoto = (step: number) => {
    if (!active) return
    setPhotoIndex((current) => (current + step + active.photos.length) % active.photos.length)
  }

  return (
    <section className="section-pad bg-background" aria-labelledby="property-demo-title">
      <div className="container">
        <header className="mb-8 max-w-3xl">
          <Badge>Data contoh</Badge>
          <h1
            id="property-demo-title"
            className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Prima Properti
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Cari unit berdasarkan lokasi dan harga, buka galeri foto, lalu hubungi penjual lewat WhatsApp.
            Seluruh unit di halaman ini adalah data contoh untuk keperluan demo.
          </p>
        </header>

        <div className="mb-8 rounded-2xl border-2 border-border bg-card p-4 sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="flex-1">
              <label
                htmlFor="property-location"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-muted-foreground"
              >
                Lokasi
              </label>
              <select
                id="property-location"
                data-property-filter-location
                className={selectClass}
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              >
                {locationOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <label
                htmlFor="property-price"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-muted-foreground"
              >
                Harga
              </label>
              <select
                id="property-price"
                data-property-filter-price
                className={selectClass}
                value={price}
                onChange={(event) => setPrice(event.target.value)}
              >
                {priceOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <Button type="button" variant="outline" data-property-reset onClick={reset}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset filter
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
            Menampilkan <strong className="font-bold text-foreground">{visible.length}</strong> dari{" "}
            {properties.length} contoh unit
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div>
            {visible.length === 0 ? (
              <div
                data-property-empty
                className="rounded-2xl border-2 border-dashed border-border bg-card px-6 py-14 text-center"
              >
                <p className="font-heading text-lg font-bold text-foreground">Tidak ada unit yang cocok</p>
                <p className="mt-2 text-sm text-muted-foreground">Coba pilih lokasi atau rentang harga lain.</p>
                <Button type="button" variant="outline" className="mt-5" onClick={reset}>
                  Reset filter
                </Button>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2">
                {visible.map((property) => (
                  <Card key={property.id} data-property-card className="group flex h-full flex-col overflow-hidden">
                    <div className="relative aspect-4/3 overflow-hidden bg-muted">
                      <Image
                        src={property.photos[0]}
                        alt={`Tampilan ${property.title}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      {property.badge ? (
                        <Badge className="absolute left-3 top-3 border border-border bg-card text-foreground">
                          {property.badge}
                        </Badge>
                      ) : null}
                    </div>
                    <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
                      <div>
                        <p className="text-[0.7rem] font-bold uppercase tracking-wide text-accent">
                          {property.type}
                        </p>
                        <h2 className="mt-1 font-heading text-lg font-bold leading-snug text-foreground">
                          {property.title}
                        </h2>
                        <p className={specClass}>
                          <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                          {property.locationLabel}
                        </p>
                      </div>
                      <p className="font-heading text-xl font-extrabold text-primary">{property.priceLabel}</p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-border pt-3">
                        <span className={specClass}>
                          <BedDouble className="h-4 w-4 shrink-0" aria-hidden="true" />
                          {property.bedrooms} kamar
                        </span>
                        <span className={specClass}>
                          <Bath className="h-4 w-4 shrink-0" aria-hidden="true" />
                          {property.bathrooms} kamar mandi
                        </span>
                        <span className={specClass}>
                          <Maximize2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                          {property.area} m2
                        </span>
                      </div>
                      <div className="mt-auto grid gap-2 pt-1 sm:grid-cols-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          data-property-detail
                          onClick={() => openDetail(property)}
                        >
                          Lihat detail
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          data-property-map-select
                          onClick={() => setSelectedId(property.id)}
                        >
                          <MapPin className="h-4 w-4" aria-hidden="true" />
                          Lihat di peta
                        </Button>
                      </div>
                      <Button asChild size="sm" data-property-wa>
                        <a href={whatsappLink(property)} target="_blank" rel="noopener noreferrer">
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          Tanya via WhatsApp
                        </a>
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          <aside className="self-start lg:sticky lg:top-24" aria-label="Peta lokasi properti">
            <div className="rounded-2xl border-2 border-border bg-card p-4 sm:p-5">
              <h2 className="font-heading text-lg font-bold text-foreground">Lokasi unit</h2>
              <p className="mt-1 text-sm text-muted-foreground">{selected.title}</p>
              <div className="mt-4 overflow-hidden rounded-xl border border-border bg-muted">
                <iframe
                  data-property-map
                  src={mapSrc}
                  title={`Peta lokasi ${selected.title}`}
                  width={640}
                  height={480}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="aspect-4/3 w-full border-0"
                />
              </div>
              <p className={specClass + " mt-3"}>
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                {selected.locationLabel}
              </p>
            </div>
          </aside>
        </div>
      </div>

      <Dialog open={active !== null} onOpenChange={(open) => (open ? undefined : setActive(null))}>
        {active ? (
          <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-xl">{active.title}</DialogTitle>
              <DialogDescription>
                {active.type} di {active.locationLabel}. {active.bedrooms} kamar, {active.bathrooms} kamar mandi, luas {active.area} m2.
              </DialogDescription>
            </DialogHeader>
            <div className="relative aspect-16/10 w-full overflow-hidden rounded-xl bg-muted">
              <Image
                data-property-gallery-main
                src={active.photos[photoIndex]}
                alt={`Foto ${photoIndex + 1} dari ${active.title}`}
                fill
                sizes="(max-width: 768px) 100vw, 720px"
                className="object-cover"
              />
              <button
                type="button"
                data-property-gallery-prev
                aria-label="Foto sebelumnya"
                onClick={() => stepPhoto(-1)}
                className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg border border-border bg-card/90 text-foreground hover:bg-card focus-visible:outline focus-visible:outline-accent"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                data-property-gallery-next
                aria-label="Foto berikutnya"
                onClick={() => stepPhoto(1)}
                className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg border border-border bg-card/90 text-foreground hover:bg-card focus-visible:outline focus-visible:outline-accent"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
              <span className="absolute bottom-2 right-2 rounded-md bg-card px-2 py-1 text-xs font-bold text-foreground">
                {photoIndex + 1} / {active.photos.length}
              </span>
            </div>
            <div className="flex gap-2" aria-label="Pilih foto">
              {active.photos.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  aria-label={`Lihat foto ${index + 1}`}
                  aria-pressed={index === photoIndex}
                  onClick={() => setPhotoIndex(index)}
                  className={`relative h-16 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 focus-visible:outline focus-visible:outline-accent ${
                    index === photoIndex ? "border-accent" : "border-border"
                  }`}
                >
                  <Image src={src} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
            <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Harga</p>
                <p className="font-heading text-xl font-extrabold text-primary">{active.priceLabel}</p>
              </div>
              <Button asChild>
                <a href={whatsappLink(active)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Tanya via WhatsApp
                </a>
              </Button>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </section>
  )
}
