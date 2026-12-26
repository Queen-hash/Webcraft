"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from "react"
import {
  address,
  contactLink,
  deliveryLink,
  gallery,
  mapEmbedSrc,
  mapsLink,
  menuCategories,
  openingHours,
  reservationLink,
} from "./data"

const navigation = [
  { href: "#menu", label: "Menu" },
  { href: "#cerita", label: "Dapur" },
  { href: "#galeri", label: "Galeri" },
  { href: "#lokasi", label: "Lokasi" },
]

const timeOptions = [
  "08.00",
  "08.30",
  "09.00",
  "09.30",
  "10.00",
  "10.30",
  "11.00",
  "11.30",
  "12.00",
  "12.30",
  "13.00",
  "13.30",
  "14.00",
  "14.30",
  "15.00",
  "15.30",
  "16.00",
  "16.30",
  "17.00",
  "17.30",
  "18.00",
  "18.30",
  "19.00",
  "19.30",
  "20.00",
  "20.30",
  "21.00",
  "21.30",
]

const guestOptions = ["1", "2", "3", "4", "5", "6", "7", "8"]

type RevealStyle = { transitionDelay: string }

const revealDelay = (index: number): RevealStyle => ({
  transitionDelay: `${Math.min(index, 4) * 40}ms`,
})

const toDateLabel = (value: string) => {
  if (!value) return ""
  const date = new Date(`${value}T12:00:00`)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date)
}

export function CafeExperience() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCategoryId, setActiveCategoryId] = useState(menuCategories[0].id)
  const [status, setStatus] = useState("")
  const dateInputRef = useRef<HTMLInputElement | null>(null)

  const activeCategory =
    menuCategories.find((category) => category.id === activeCategoryId) ?? menuCategories[0]

  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-ruang-rasa]")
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
  }, [])

  useEffect(() => {
    const input = dateInputRef.current
    if (!input) return

    const today = new Date()
    const iso = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-")

    input.min = iso
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [menuOpen])

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  const onTabKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = menuCategories.length - 1
    let next = -1

    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1
    else if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = last

    if (next < 0) return

    event.preventDefault()
    const nextCategory = menuCategories[next]
    setActiveCategoryId(nextCategory.id)
    window.requestAnimationFrame(() => {
      document.getElementById(`rr-tab-${nextCategory.id}`)?.focus()
    })
  }

  const onSubmitReservation = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const url = reservationLink({
      name: String(data.get("name") ?? "").trim(),
      dateLabel: toDateLabel(String(data.get("date") ?? "")),
      time: String(data.get("time") ?? ""),
      guests: String(data.get("guests") ?? ""),
    })
    window.open(url, "_blank", "noopener,noreferrer")
    setStatus("Pesan reservasi dibuka di tab baru WhatsApp WebCraft.")
  }

  return (
    <div className="rr-page">
      <a className="rr-skip" href="#rr-konten">
        Lewati ke konten
      </a>

      <header className="rr-header">
        <div className="rr-shell rr-header__inner">
          <a className="rr-brand" href="#atas">
            <span className="rr-brand__name">Ruang Rasa</span>
            <span className="rr-brand__sub">Kafe &amp; Dapur</span>
            <span className="sr-only">, kembali ke atas</span>
          </a>

          <nav
            className="rr-nav"
            id="rr-nav"
            data-open={menuOpen ? "true" : "false"}
            aria-label="Navigasi utama"
          >
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <a className="rr-nav__cta" href="#reservasi" onClick={closeMenu}>
              Reservasi meja
            </a>
          </nav>

          <button
            type="button"
            className="rr-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="rr-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Tutup" : "Menu"}
          </button>
        </div>
      </header>

      <div id="rr-konten">
        <section className="rr-hero" id="atas" aria-labelledby="rr-hero-title">
          <div className="rr-shell rr-hero__grid">
            <div className="rr-hero__copy">
              <p className="rr-eyebrow" data-reveal style={revealDelay(0)}>
                Kafe &amp; dapur &middot; Jakarta Selatan
              </p>
              <h1
                id="rr-hero-title"
                className="rr-display rr-hero__title"
                data-reveal
                style={revealDelay(1)}
              >
                Tempat makan yang terasa seperti pulang.
              </h1>
              <p className="rr-hero__lead" data-reveal style={revealDelay(2)}>
                Menu harian dari dapur kami, kopi yang diseduh pelan, dan meja panjang untuk
                makan bersama. Buka setiap hari dari pagi sampai malam.
              </p>
              <div className="rr-hero__actions" data-reveal style={revealDelay(3)}>
                <a className="rr-btn rr-btn--primary" href="#reservasi">
                  Reservasi meja
                </a>
                <a className="rr-textlink" href="#menu">
                  Lihat menu
                </a>
              </div>
            </div>

            <div className="rr-hero__visual" data-reveal style={revealDelay(2)}>
              <div className="rr-hero__photo">
                <Image
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80"
                  alt="Ruang utama kafe dengan meja kayu dan cahaya alami"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(min-width: 900px) 44vw, 92vw"
                  className="rr-cover"
                />
              </div>
              <div className="rr-hours-card">
                <p className="rr-hours-card__label">Buka hari ini</p>
                <p className="rr-hours-card__time">08.00 - 22.00</p>
                <p className="rr-hours-card__note">Meja untuk 2 sampai 8 orang.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="rr-intro" id="cerita" aria-labelledby="rr-intro-title">
          <div className="rr-shell rr-intro__grid">
            <div>
              <h2
                id="rr-intro-title"
                className="rr-display rr-intro__title"
                data-reveal
                style={revealDelay(1)}
              >
                Masakan rumahan, dikerjakan dengan tenang.
              </h2>
              <p className="rr-intro__body" data-reveal style={revealDelay(2)}>
                Menu kami berganti mengikuti bahan yang datang pagi itu. Sebagian besar hidangan
                dimasak setelah dipesan, jadi tidak selalu cepat, tetapi selalu segar. Kopi
                diseduh satu per satu, dan roti dibuat di dapur yang sama.
              </p>
            </div>

            <dl className="rr-facts" data-reveal style={revealDelay(2)}>
              <div>
                <dt>Jam buka</dt>
                <dd>Setiap hari, 08.00 - 22.00</dd>
              </div>
              <div>
                <dt>Reservasi</dt>
                <dd>Lewat WhatsApp</dd>
              </div>
              <div>
                <dt>Pesan antar</dt>
                <dd>Area sekitar Kemang</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="rr-menu" id="menu" aria-labelledby="rr-menu-title">
          <div className="rr-shell">
            <header className="rr-menu__head">
              <div>
                <p className="rr-eyebrow rr-eyebrow--light" data-reveal>
                  Menu
                </p>
                <h2
                  id="rr-menu-title"
                  className="rr-display rr-menu__title"
                  data-reveal
                  style={revealDelay(1)}
                >
                  Menu hari ini
                </h2>
              </div>
              <p className="rr-menu__note" data-reveal style={revealDelay(2)}>
                Contoh menu dan harga. Pilihan dapat berubah mengikuti bahan yang tersedia.
              </p>
            </header>

            <div className="rr-menu__layout">
              <figure className="rr-menu__feature" data-reveal>
                <div className="rr-menu__feature-frame">
                  <Image
                    key={activeCategory.image}
                    src={activeCategory.image}
                    alt={activeCategory.imageAlt}
                    fill
                    sizes="(min-width: 900px) 40vw, 92vw"
                    className="rr-cover rr-feature-img"
                  />
                </div>
                <figcaption>{activeCategory.caption}</figcaption>
              </figure>

              <div className="rr-menu__panel" data-reveal style={revealDelay(1)}>
                <div className="rr-tabs" role="tablist" aria-label="Kategori menu">
                  {menuCategories.map((category, index) => {
                    const selected = category.id === activeCategoryId
                    return (
                      <button
                        key={category.id}
                        type="button"
                        role="tab"
                        id={`rr-tab-${category.id}`}
                        className="rr-tab"
                        aria-selected={selected}
                        aria-controls={`rr-panel-${category.id}`}
                        tabIndex={selected ? 0 : -1}
                        onClick={() => setActiveCategoryId(category.id)}
                        onKeyDown={(event) => onTabKeyDown(event, index)}
                      >
                        {category.label}
                      </button>
                    )
                  })}
                </div>

                <div
                  key={activeCategory.id}
                  role="tabpanel"
                  id={`rr-panel-${activeCategory.id}`}
                  aria-labelledby={`rr-tab-${activeCategory.id}`}
                  tabIndex={0}
                  className="rr-menu__panel-body"
                >
                  <p className="rr-menu__cat-note">{activeCategory.note}</p>
                  <ul className="rr-menu__list">
                    {activeCategory.items.map((item) => (
                      <li key={item.name} className="rr-menu__item">
                        <div className="rr-menu__item-head">
                          <h3 className="rr-menu__name">{item.name}</h3>
                          <span className="rr-menu__dots" aria-hidden="true" />
                          <p className="rr-menu__price">{item.price}</p>
                        </div>
                        <p className="rr-menu__desc">{item.description}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="rr-reserve" id="reservasi" aria-labelledby="rr-reserve-title">
          <div className="rr-shell rr-reserve__grid">
            <div className="rr-reserve__intro">
              <h2
                id="rr-reserve-title"
                className="rr-display rr-reserve__title"
                data-reveal
                style={revealDelay(1)}
              >
                Atur waktu makan Anda.
              </h2>
              <p className="rr-reserve__body" data-reveal style={revealDelay(2)}>
                Isi tanggal, jam, dan jumlah tamu untuk mencoba alur reservasi di demo ini. Tombol di
                bawah membuka WhatsApp dengan pesan contoh untuk Ruang Rasa.
              </p>

              <dl className="rr-reserve__notes" data-reveal style={revealDelay(3)}>
                <div>
                  <dt>Jam tenang</dt>
                  <dd>10.00 - 11.30 dan 14.00 - 16.30</dd>
                </div>
                <div>
                  <dt>Rombongan</dt>
                  <dd>Lebih dari 8 orang, hubungi WhatsApp</dd>
                </div>
              </dl>

              <div className="rr-reserve__photo" data-reveal style={revealDelay(4)}>
                <Image
                  src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80"
                  alt="Meja makan di ruang restoran yang tenang"
                  fill
                  sizes="(min-width: 900px) 40vw, 92vw"
                  className="rr-cover"
                />
              </div>
            </div>

            <form className="rr-form" onSubmit={onSubmitReservation} data-reveal style={revealDelay(2)}>
              <h3 className="rr-form__title">Detail reservasi</h3>

              <div className="rr-form__grid">
                <div className="rr-field rr-field--full">
                  <label htmlFor="rr-name">Nama (opsional)</label>
                  <input
                    id="rr-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Nama Anda"
                  />
                </div>

                <div className="rr-field">
                  <label htmlFor="rr-date">Tanggal</label>
                  <input id="rr-date" name="date" type="date" required ref={dateInputRef} />
                </div>

                <div className="rr-field">
                  <label htmlFor="rr-time">Jam</label>
                  <select id="rr-time" name="time" required defaultValue="19.00">
                    {timeOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="rr-field rr-field--full">
                  <label htmlFor="rr-guests">Jumlah tamu</label>
                  <select id="rr-guests" name="guests" required defaultValue="2">
                    {guestOptions.map((option) => (
                      <option key={option} value={option}>
                        {option} orang
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button type="submit" className="rr-btn rr-btn--tomato rr-form__submit">
                Kirim reservasi via WhatsApp
              </button>
              <p className="rr-form__hint">
                Demo ini tidak mengirim reservasi sungguhan. Pesan dibuka di WhatsApp untuk
                menunjukkan alur integrasi; tidak ada pembayaran di halaman ini.
              </p>
              <p className="rr-form__status" role="status" aria-live="polite">
                {status}
              </p>
            </form>
          </div>
        </section>

        <section className="rr-gallery" id="galeri" aria-labelledby="rr-gallery-title">
          <div className="rr-shell">
            <header className="rr-gallery__head">
              <div>
                <h2
                  id="rr-gallery-title"
                  className="rr-display rr-gallery__title"
                  data-reveal
                  style={revealDelay(1)}
                >
                  Ruang untuk makan pelan-pelan.
                </h2>
              </div>
              <p className="rr-gallery__note" data-reveal style={revealDelay(2)}>
                Foto suasana dan hidangan di halaman ini adalah contoh.
              </p>
            </header>

            <div
              className="rr-gallery__grid"
              role="region"
              aria-label="Galeri foto Ruang Rasa"
              tabIndex={0}
            >
              {gallery.map((item, index) => (
                <figure
                  key={item.src}
                  className="rr-gallery__item"
                  data-reveal
                  style={revealDelay(index)}
                >
                  <div className="rr-gallery__frame">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 900px) 24vw, 78vw"
                      className="rr-cover"
                    />
                  </div>
                  <figcaption>{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="rr-location" id="lokasi" aria-labelledby="rr-location-title">
          <div className="rr-shell rr-location__grid">
            <div className="rr-location__info">
              <h2
                id="rr-location-title"
                className="rr-display rr-location__title"
                data-reveal
                style={revealDelay(1)}
              >
                Mampir ke Kemang.
              </h2>
              <address className="rr-location__address" data-reveal style={revealDelay(2)}>
                {address.street}
                <br />
                {address.area}
              </address>

              <dl className="rr-location__hours" data-reveal style={revealDelay(3)}>
                {openingHours.map((entry) => (
                  <div key={entry.days}>
                    <dt>{entry.days}</dt>
                    <dd>{entry.time}</dd>
                  </div>
                ))}
              </dl>

              <a
                className="rr-textlink rr-location__link"
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                data-reveal
              >
                Buka di Google Maps
              </a>
            </div>

            <div className="rr-location__map" data-reveal style={revealDelay(2)}>
              <iframe
                src={mapEmbedSrc}
                title="Peta lokasi Ruang Rasa di Kemang, Jakarta Selatan"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        <section className="rr-delivery" aria-labelledby="rr-delivery-title">
          <div className="rr-shell rr-delivery__inner">
            <div>
              <h2
                id="rr-delivery-title"
                className="rr-display rr-delivery__title"
                data-reveal
                style={revealDelay(1)}
              >
                Ingin makan di rumah?
              </h2>
              <p className="rr-delivery__body" data-reveal style={revealDelay(2)}>
                Di versi nyata, tombol ini membuka WhatsApp dengan menu yang dipilih. Pada demo ini,
                pesan dikirim ke WhatsApp dengan konteks Ruang Rasa.
              </p>
            </div>
            <a
              className="rr-btn rr-btn--tomato rr-delivery__cta"
              href={deliveryLink}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
            >
              Pesan lewat WhatsApp
            </a>
          </div>
        </section>

        <footer className="rr-footer">
          <div className="rr-shell rr-footer__top">
            <div className="rr-footer__brand">
              <p className="rr-brand__name">Ruang Rasa</p>
              <p className="rr-footer__tagline">
                Kafe &amp; dapur di Kemang, Jakarta Selatan. Masakan rumahan, kopi, dan meja
                panjang untuk makan bersama.
              </p>
              <a className="rr-footer__link" href={contactLink} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </div>

            <nav className="rr-footer__nav" aria-label="Navigasi footer">
              <p className="rr-footer__label">Halaman</p>
              <a href="#menu">Menu</a>
              <a href="#cerita">Dapur</a>
              <a href="#galeri">Galeri</a>
              <a href="#lokasi">Lokasi</a>
              <a href="#reservasi">Reservasi</a>
            </nav>

            <div className="rr-footer__visit">
              <p className="rr-footer__label">Datang</p>
              <address>
                {address.street}
                <br />
                {address.area}
              </address>
              <p className="rr-footer__hours">
                {openingHours.map((entry) => (
                  <span key={entry.days}>
                    {entry.days}: {entry.time}
                  </span>
                ))}
              </p>
            </div>
          </div>

          <div className="rr-shell rr-footer__bottom">
            <p>&copy; 2026 Ruang Rasa. Contoh tampilan untuk keperluan demo.</p>
            <p>Menu, harga, alamat, dan foto bersifat ilustrasi. Halaman contoh untuk keperluan demo.</p>
          </div>
        </footer>
      </div>

      <div className="rr-mobilebar" aria-label="Aksi cepat">
        <a className="rr-btn rr-btn--primary" href="#reservasi">
          Reservasi
        </a>
        <a
          className="rr-btn rr-btn--ghost"
          href={deliveryLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          Pesan antar
        </a>
      </div>
    </div>
  )
}
