"use client"

import Image from "next/image"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import {
  heroPhoto,
  locationOptions,
  priceOptions,
  properties,
  whatsappInquiryLink,
  whatsappLink,
  type Property,
} from "./data"

const navigation = [
  { href: "#beranda", label: "Beranda" },
  { href: "#properti", label: "Properti" },
  { href: "#lokasi", label: "Lokasi" },
  { href: "#tentang", label: "Tentang" },
  { href: "#kontak", label: "Kontak" },
]

type RevealStyle = { transitionDelay: string }

const revealDelay = (index: number): RevealStyle => ({
  transitionDelay: `${Math.min(index, 4) * 40}ms`,
})

export function PropertyExperience() {
  const [location, setLocation] = useState("all")
  const [price, setPrice] = useState("all")
  const [selectedId, setSelectedId] = useState(properties[0].id)
  const [active, setActive] = useState<Property | null>(null)
  const [photoIndex, setPhotoIndex] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const previousFocus = useRef<HTMLElement | null>(null)
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const closeRef = useRef<HTMLButtonElement | null>(null)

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

  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-prima-demo]")
    if (!root) return

    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
      (target) => target.getAttribute("data-visible") !== "true"
    )
    if (targets.length === 0) return

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      for (const target of targets) target.setAttribute("data-visible", "true")
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute("data-visible", "true")
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
    )

    for (const target of targets) observer.observe(target)
    return () => observer.disconnect()
  }, [visible])

  const selected = visible.length > 0
    ? visible.find((property) => property.id === selectedId) ?? visible[0]
    : null
  const mapSrc = selected
    ? `https://www.google.com/maps?q=${selected.lat},${selected.lng}&z=15&output=embed`
    : ""

  const closeDetail = useCallback(() => {
    setActive(null)
    setPhotoIndex(0)
    window.requestAnimationFrame(() => {
      const trigger = previousFocus.current
      if (trigger?.isConnected) trigger.focus()
    })
  }, [])

  const openDetail = (property: Property, trigger: HTMLButtonElement) => {
    previousFocus.current = trigger
    setPhotoIndex(0)
    setActive(property)
  }

  const reset = () => {
    setLocation("all")
    setPrice("all")
    setSelectedId(properties[0].id)
  }

  const stepPhoto = (step: number) => {
    if (!active) return
    setPhotoIndex((current) => (current + step + active.photos.length) % active.photos.length)
  }

  const focusMap = (property: Property) => {
    setSelectedId(property.id)
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    document.getElementById("lokasi")?.scrollIntoView({ behavior, block: "start" })
  }

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [menuOpen])

  useEffect(() => {
    if (!active) return
    window.requestAnimationFrame(() => closeRef.current?.focus())

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        closeDetail()
        return
      }
      if (event.key !== "Tab" || !dialogRef.current) return

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), select, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.offsetParent !== null)

      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [active, closeDetail])

  return (
    <div className="pp-page">
      <header className="pp-header" id="beranda">
        <div className="pp-header__inner">
          <a className="pp-brand" href="#beranda" aria-label="Prima Properti, kembali ke atas">
            Prima Properti
          </a>

          <nav className="pp-nav" id="pp-nav" data-open={menuOpen ? "true" : "false"} aria-label="Navigasi utama">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              className="pp-nav__wa"
              href={whatsappInquiryLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              Tanya via WhatsApp
            </a>
          </nav>

          <div className="pp-header__tools">
            <button
              type="button"
              className="pp-menu-button"
              aria-expanded={menuOpen}
              aria-controls="pp-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? "Tutup menu" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <section className="pp-hero" aria-labelledby="pp-hero-title">
        <div className="pp-hero__media">
          <Image
            src={heroPhoto}
            alt="Rumah dengan fasad modern dan halaman luas"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="pp-hero__image"
          />
        </div>
        <div className="pp-hero__overlay" aria-hidden="true" />
        <div className="pp-hero__content">
          <div className="pp-wrap pp-hero__copy">
            <h1 id="pp-hero-title" className="pp-heading pp-hero__title" data-reveal style={revealDelay(1)}>
              Rumah yang cocok, dicari dengan tenang.
            </h1>
            <p className="pp-hero__lead" data-reveal style={revealDelay(2)}>
              Jelajahi enam unit contoh di Jakarta dan Bandung. Filter lokasi dan harga, buka galeri foto, lalu lanjut ke WhatsApp bila tertarik.
            </p>
            <div className="pp-hero__actions" data-reveal style={revealDelay(3)}>
              <a className="pp-btn pp-btn--primary" href="#properti">Lihat unit</a>
              <a
                className="pp-btn pp-btn--outline-light"
                href={whatsappInquiryLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Tanya via WhatsApp
              </a>
            </div>
          </div>
        </div>
        <noscript>
          <style>{`[data-prima-demo] [data-reveal] { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
      </section>

      <section className="pp-section pp-section--paper" id="properti" aria-labelledby="pp-properti-title">
        <div className="pp-wrap">
          <div className="pp-section-head">
            <div>
              <h2 id="pp-properti-title" className="pp-heading pp-section__title">Pilih unit yang ingin dilihat</h2>
            </div>
            <p className="pp-section__intro">
              Saring berdasarkan lokasi dan rentang harga, lalu buka detail unit untuk melihat foto dan lokasinya.
            </p>
          </div>

          <div className="pp-filter" aria-label="Filter properti">
            <div>
              <label htmlFor="filter-lokasi">Lokasi</label>
              <select
                id="filter-lokasi"
                data-property-filter-location
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              >
                {locationOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="filter-harga">Harga</label>
              <select
                id="filter-harga"
                data-property-filter-price
                value={price}
                onChange={(event) => setPrice(event.target.value)}
              >
                {priceOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
            <button type="button" className="pp-btn pp-btn--secondary" data-property-reset onClick={reset}>
              Reset filter
            </button>
          </div>

          <p className="pp-result" aria-live="polite">
            Menampilkan <strong>{visible.length}</strong> dari {properties.length} unit.
          </p>

          <div className="pp-layout">
            <div>
              {visible.length === 0 ? (
                <div className="pp-empty" data-property-empty>
                  <h3 className="pp-heading">Tidak ada unit yang cocok</h3>
                  <p>Coba pilih lokasi atau rentang harga lain.</p>
                  <button type="button" className="pp-btn pp-btn--secondary" onClick={reset}>Reset filter</button>
                </div>
              ) : (
                <div className="pp-grid">
                  {visible.map((property, index) => (
                    <article
                      className="pp-card"
                      data-property-card
                      data-reveal
                      style={revealDelay(index)}
                      key={property.id}
                    >
                      <div className="pp-card__media">
                        <Image
                          src={property.photos[0]}
                          alt={`Tampilan ${property.title}`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="pp-card__image"
                        />
                      </div>
                      <div className="pp-card__body">
                        <div>
                          <p className="pp-card__type">{property.type}</p>
                          <h3 className="pp-heading pp-card__title">{property.title}</h3>
                          <p className="pp-card__location">{property.locationLabel}</p>
                        </div>
                        <p className="pp-card__price">{property.priceLabel}</p>
                        <div className="pp-specs">
                          <span>{property.bedrooms} kamar</span>
                          <span>{property.bathrooms} kamar mandi</span>
                          <span>{property.area} m2</span>
                        </div>
                        <div className="pp-card__actions">
                          <button
                            type="button"
                            className="pp-btn pp-btn--secondary"
                            data-property-detail
                            onClick={(event) => openDetail(property, event.currentTarget)}
                          >
                            Lihat detail
                          </button>
                          <button
                            type="button"
                            className="pp-btn pp-btn--quiet"
                            onClick={() => focusMap(property)}
                          >
                            Lihat di peta
                          </button>
                          <a
                            className="pp-btn pp-btn--primary"
                            href={whatsappLink(property)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Tanya via WhatsApp
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            <aside className="pp-aside" id="lokasi" aria-labelledby="pp-map-title">
              <div className="pp-map-card">
                <h3 id="pp-map-title" className="pp-heading pp-map-card__title">Lokasi unit</h3>
                {selected ? (
                  <>
                    <p className="pp-map-card__selected">{selected.title}</p>
                    <div className="pp-map-frame">
                      <iframe
                        data-property-map
                        src={mapSrc}
                        title={`Peta lokasi ${selected.title}`}
                        width={640}
                        height={480}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                    <p className="pp-map-card__note">{selected.locationLabel}. Titik peta adalah perkiraan untuk contoh ini.</p>
                  </>
                ) : (
                  <p className="pp-map-card__note">Tidak ada unit yang cocok dengan filter saat ini.</p>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="pp-section pp-section--white" id="tentang" aria-labelledby="pp-tentang-title">
        <div className="pp-wrap pp-about">
          <div className="pp-about__panel">
            <h2 id="pp-tentang-title" className="pp-heading pp-about__title">
              Rumah yang pas dimulai dari cerita yang jelas.
            </h2>
          </div>
          <div className="pp-about__body">
            <h3 className="pp-heading">Mendampingi pencarian rumah di Jakarta dan Bandung</h3>
            <p>
              Prima Properti membantu calon pemilik membandingkan unit berdasarkan lokasi, luas, dan harga, lalu menjawab pertanyaan langsung lewat WhatsApp. Setiap unit dilengkapi foto, spesifikasi, dan perkiraan titik peta.
            </p>
            <p>
              Tim kami mendampingi dari kunjungan pertama sampai proses serah terima, termasuk pengecekan dokumen dan simulasi pembayaran.
            </p>
          </div>
        </div>
      </section>

      <section className="pp-contact" id="kontak" aria-labelledby="pp-kontak-title">
        <div className="pp-wrap pp-contact__inner">
          <div>
            <h2 id="pp-kontak-title" className="pp-heading pp-contact__title">Punya pertanyaan tentang unit?</h2>
            <p className="pp-contact__text">
              Ceritakan kebutuhan Anda: lokasi, jumlah kamar, dan rentang harga. Kami bantu carikan unit yang sesuai.
            </p>
          </div>
          <a
            className="pp-btn pp-btn--primary"
            href={whatsappInquiryLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Tanya via WhatsApp
          </a>
        </div>
      </section>

      <footer className="pp-footer">
        <div className="pp-wrap pp-footer__inner">
          <p>© 2026 Prima Properti.</p>
          <p>Halaman contoh. Unit, harga, foto, dan titik peta bersifat ilustrasi.</p>
        </div>
      </footer>

      {active ? (
        <div className="pp-dialog-backdrop" onClick={closeDetail}>
          <div
            className="pp-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pp-dialog-title"
            ref={dialogRef}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="pp-dialog__head">
              <div>
                <p className="pp-card__type">{active.type}</p>
                <h2 id="pp-dialog-title" className="pp-heading pp-dialog__title">{active.title}</h2>
              </div>
              <button
                type="button"
                className="pp-btn pp-btn--quiet"
                ref={closeRef}
                onClick={closeDetail}
              >
                Tutup
              </button>
            </div>
            <div className="pp-dialog__body">
              <div className="pp-dialog__media">
                <Image
                  key={active.photos[photoIndex]}
                  src={active.photos[photoIndex]}
                  alt={`Foto ${photoIndex + 1} dari ${active.title}`}
                  fill
                  sizes="(max-width: 760px) 100vw, 720px"
                  className="pp-dialog__image"
                />
                <button
                  type="button"
                  className="pp-gallery-nav pp-gallery-nav--prev"
                  aria-label="Foto sebelumnya"
                  data-property-gallery-prev
                  onClick={() => stepPhoto(-1)}
                >
                  Sebelumnya
                </button>
                <button
                  type="button"
                  className="pp-gallery-nav pp-gallery-nav--next"
                  aria-label="Foto berikutnya"
                  data-property-gallery-next
                  onClick={() => stepPhoto(1)}
                >
                  Berikutnya
                </button>
                <span className="pp-gallery-count">{photoIndex + 1} / {active.photos.length}</span>
              </div>

              <div className="pp-thumbs" aria-label="Pilih foto">
                {active.photos.map((src, index) => (
                  <button
                    type="button"
                    key={src}
                    className="pp-thumb"
                    aria-label={`Lihat foto ${index + 1}`}
                    aria-pressed={index === photoIndex}
                    onClick={() => setPhotoIndex(index)}
                  >
                    <Image src={src} alt="" fill sizes="88px" className="pp-thumb__image" />
                  </button>
                ))}
              </div>

              <p className="pp-dialog__meta">
                {active.locationLabel}. {active.bedrooms} kamar, {active.bathrooms} kamar mandi, luas {active.area} m2.
              </p>

              <div className="pp-dialog__foot">
                <div>
                  <p className="pp-card__type">Harga contoh</p>
                  <p className="pp-card__price">{active.priceLabel}</p>
                </div>
                <a
                  className="pp-btn pp-btn--primary"
                  href={whatsappLink(active)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Tanya via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
