"use client"

import Image from "next/image"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import {
  categories,
  checkoutLink,
  colorHex,
  colorLabel,
  colorOptions,
  formatRupiah,
  inquiryLink,
  priceRanges,
  products,
  sizeGuide,
  sizeOptions,
  type CartLine,
  type CategoryId,
  type Product,
} from "./data"

const navigation = [
  { href: "#koleksi", label: "Koleksi" },
  { href: "#ukuran", label: "Panduan ukuran" },
  { href: "#kontak", label: "Kontak" },
]

function IconBag() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M5 8h14l1 12H4L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  )
}

function IconClose() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

type SortId = "baru" | "termurah" | "termahal"

const sortOptions: { id: SortId; label: string }[] = [
  { id: "baru", label: "Urutan katalog" },
  { id: "termurah", label: "Harga terendah" },
  { id: "termahal", label: "Harga tertinggi" },
]

export function KatalogExperience() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [category, setCategory] = useState<CategoryId | "semua">("semua")
  const [size, setSize] = useState<string>("semua")
  const [color, setColor] = useState<string>("semua")
  const [price, setPrice] = useState<string>("semua")
  const [query, setQuery] = useState("")
  const [sort, setSort] = useState<SortId>("baru")

  const [active, setActive] = useState<Product | null>(null)
  const [photoIndex, setPhotoIndex] = useState(0)
  const [selectedSize, setSelectedSize] = useState<string>("")
  const [selectedColor, setSelectedColor] = useState<string>("")
  const [detailStatus, setDetailStatus] = useState("")

  const [cart, setCart] = useState<CartLine[]>([])
  const [cartOpen, setCartOpen] = useState(false)

  const previousFocus = useRef<HTMLElement | null>(null)
  const detailRef = useRef<HTMLDivElement | null>(null)
  const detailCloseRef = useRef<HTMLButtonElement | null>(null)
  const cartRef = useRef<HTMLDivElement | null>(null)
  const cartCloseRef = useRef<HTMLButtonElement | null>(null)

  const cartCount = useMemo(
    () => cart.reduce((sum, line) => sum + line.quantity, 0),
    [cart]
  )

  const cartTotal = useMemo(
    () =>
      cart.reduce((sum, line) => {
        const product = products.find((item) => item.id === line.productId)
        return sum + (product ? product.price * line.quantity : 0)
      }, 0),
    [cart]
  )

  const visible = useMemo(() => {
    const range = priceRanges.find((option) => option.id === price)
    const min = range?.min ?? 0
    const max = range?.max ?? Infinity
    const needle = query.trim().toLowerCase()

    const filtered = products.filter((product) => {
      const matchCategory = category === "semua" || product.category === category
      const matchSize = size === "semua" || product.sizes.includes(size)
      const matchColor = color === "semua" || product.colors.includes(color)
      const matchPrice = product.price >= min && product.price < max
      const matchQuery =
        needle.length === 0 ||
        product.name.toLowerCase().includes(needle) ||
        product.description.toLowerCase().includes(needle)
      return matchCategory && matchSize && matchColor && matchPrice && matchQuery
    })

    if (sort === "termurah") return [...filtered].sort((a, b) => a.price - b.price)
    if (sort === "termahal") return [...filtered].sort((a, b) => b.price - a.price)
    return filtered
  }, [category, size, color, price, query, sort])

  const resetFilters = () => {
    setCategory("semua")
    setSize("semua")
    setColor("semua")
    setPrice("semua")
    setQuery("")
    setSort("baru")
  }

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [menuOpen])

  const openDetail = (product: Product, trigger: HTMLButtonElement) => {
    previousFocus.current = trigger
    setPhotoIndex(0)
    setDetailStatus("")
    setActive(product)
    setSelectedSize(product.sizes[0] ?? "")
    setSelectedColor(product.colors[0] ?? "")
  }

  const closeDetail = useCallback(() => {
    setActive(null)
    setPhotoIndex(0)
    window.requestAnimationFrame(() => {
      const trigger = previousFocus.current
      if (trigger?.isConnected) trigger.focus()
    })
  }, [])

  const openCart = (trigger: HTMLButtonElement) => {
    previousFocus.current = trigger
    setCartOpen(true)
  }

  const closeCart = useCallback(() => {
    setCartOpen(false)
    window.requestAnimationFrame(() => {
      const trigger = previousFocus.current
      if (trigger?.isConnected) trigger.focus()
    })
  }, [])

  const stepPhoto = (step: number) => {
    if (!active) return
    setPhotoIndex((current) => (current + step + active.photos.length) % active.photos.length)
  }

  const addToCart = () => {
    if (!active) return
    if (active.stock === "habis") return
    if (!selectedSize || !selectedColor) {
      setDetailStatus("Pilih ukuran dan warna terlebih dahulu.")
      return
    }

    setCart((current) => {
      const index = current.findIndex(
        (line) =>
          line.productId === active.id &&
          line.size === selectedSize &&
          line.color === selectedColor
      )
      if (index >= 0) {
        const next = [...current]
        next[index] = { ...next[index], quantity: next[index].quantity + 1 }
        return next
      }
      return [...current, { productId: active.id, size: selectedSize, color: selectedColor, quantity: 1 }]
    })
    setDetailStatus(`${active.name} ditambahkan ke keranjang.`)
  }

  const changeQuantity = (index: number, delta: number) => {
    setCart((current) => {
      const next = [...current]
      const quantity = next[index].quantity + delta
      if (quantity < 1) return current
      next[index] = { ...next[index], quantity }
      return next
    })
  }

  const removeLine = (index: number) => {
    setCart((current) => current.filter((_, i) => i !== index))
  }

  // Focus trap and Escape for the detail dialog
  useEffect(() => {
    if (!active) return
    window.requestAnimationFrame(() => detailCloseRef.current?.focus())

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        closeDetail()
        return
      }
      if (event.key !== "Tab" || !detailRef.current) return

      const focusable = Array.from(
        detailRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), select, input, [tabindex]:not([tabindex="-1"])'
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

  // Focus trap and Escape for the cart dialog
  useEffect(() => {
    if (!cartOpen) return
    window.requestAnimationFrame(() => cartCloseRef.current?.focus())

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        closeCart()
        return
      }
      if (event.key !== "Tab" || !cartRef.current) return

      const focusable = Array.from(
        cartRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
  }, [cartOpen, closeCart])

  return (
    <div className="kt-page">
      <a className="kt-skip" href="#kt-konten">
        Lewati ke konten
      </a>

      <header className="kt-header">
        <div className="kt-shell kt-header__inner">
          <a className="kt-brand" href="#atas">
            <span className="kt-brand__name">Lapis</span>
            <span className="kt-brand__sub">Katalog pakaian</span>
            <span className="sr-only">, kembali ke atas</span>
          </a>

          <nav
            className="kt-nav"
            id="kt-nav"
            data-open={menuOpen ? "true" : "false"}
            aria-label="Navigasi utama"
          >
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="kt-header__tools">
            <button
              type="button"
              className="kt-cartbtn"
              onClick={(event) => openCart(event.currentTarget)}
              aria-label={`Keranjang, buka (${cartCount} item)`}
            >
              <IconBag />
              <span className="kt-cartbtn__label">Keranjang</span>
              <span className="kt-cartbtn__count">{cartCount}</span>
            </button>
            <button
              type="button"
              className="kt-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="kt-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? "Tutup" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <div id="kt-konten">
        <section className="kt-hero" id="atas" aria-labelledby="kt-hero-title">
          <div className="kt-shell kt-hero__grid">
            <div>
              <h1 id="kt-hero-title" className="kt-display kt-hero__title">
                Bahan yang enak dipakai, harga yang masuk akal.
              </h1>
              <p className="kt-hero__lead">
                Dua belas potong pakaian yang dipilih karena bahannya tahan lama dan potongannya
                gampang dipadupadankan. Saring sesuai ukuran dan warna, lalu pesan lewat WhatsApp.
              </p>
              <div className="kt-hero__actions">
                <a className="kt-btn kt-btn--ink" href="#koleksi">
                  Lihat koleksi
                </a>
                <a className="kt-textlink" href="#ukuran">
                  Panduan ukuran
                </a>
              </div>
            </div>

            <figure>
              <div className="kt-hero__media">
                <Image
                  src={products[0].photos[0]}
                  alt="Kaos katun berat warna putih tulang"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(min-width: 900px) 46vw, 92vw"
                  className="kt-cover"
                />
              </div>
              <figcaption className="kt-hero__caption">
                Foto dan harga adalah data contoh untuk demo katalog.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="kt-filter" aria-labelledby="kt-filter-title">
          <div className="kt-shell">
            <h2 id="kt-filter-title" className="sr-only">
              Saring produk
            </h2>

            <div className="kt-filter__row">
              <div className="kt-field">
                <label htmlFor="kt-category">Kategori</label>
                <select
                  id="kt-category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value as CategoryId | "semua")}
                >
                  {categories.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="kt-field">
                <label htmlFor="kt-size">Ukuran</label>
                <select id="kt-size" value={size} onChange={(event) => setSize(event.target.value)}>
                  <option value="semua">Semua ukuran</option>
                  {sizeOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="kt-field">
                <label htmlFor="kt-price">Harga</label>
                <select id="kt-price" value={price} onChange={(event) => setPrice(event.target.value)}>
                  {priceRanges.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="kt-field">
                <label htmlFor="kt-sort">Urutkan</label>
                <select id="kt-sort" value={sort} onChange={(event) => setSort(event.target.value as SortId)}>
                  {sortOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="kt-field">
                <label htmlFor="kt-search">Cari produk</label>
                <input
                  id="kt-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Kaos, linen, jaket"
                />
              </div>
            </div>

            <div className="kt-filter__meta">
              <p className="kt-result" aria-live="polite">
              Menampilkan <strong>{visible.length}</strong> dari {products.length} produk contoh.
              </p>

              <div className="kt-chiprow" role="group" aria-label="Warna">
                <button
                  type="button"
                  className="kt-chip"
                  aria-pressed={color === "semua"}
                  onClick={() => setColor("semua")}
                >
                  Semua warna
                </button>
                {colorOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    className="kt-chip"
                    aria-pressed={color === option.id}
                    onClick={() => setColor(option.id)}
                  >
                    <span
                      className="kt-chip__dot"
                      style={{ backgroundColor: option.hex }}
                      aria-hidden="true"
                    />
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="kt-collection" id="koleksi" aria-labelledby="kt-koleksi-title">
          <div className="kt-shell">
            <div className="kt-collection__head">
              <h2 id="kt-koleksi-title" className="kt-display kt-collection__title">
                Koleksi
              </h2>
              <p className="kt-collection__note">
                Semua produk adalah contoh. Harga dan stok mengikuti data demo.
              </p>
            </div>

            {visible.length === 0 ? (
              <div className="kt-empty">
                <h3>Belum ada yang cocok</h3>
                <p>Longgarkan salah satu filter atau coba kata kunci lain.</p>
                <button type="button" className="kt-btn kt-btn--outline" onClick={resetFilters}>
                  Tampilkan semua produk
                </button>
              </div>
            ) : (
              <div className="kt-grid">
                {visible.map((product) => (
                  <article
                    key={product.id}
                    className={`kt-card${product.featured ? " kt-card--featured" : ""}`}
                  >
                    <div className="kt-card__media">
                      <Image
                        src={product.photos[0]}
                        alt={product.name}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 560px) 50vw, 100vw"
                        className="kt-card__image"
                      />
                      {product.stock === "habis" ? (
                        <span className="kt-card__flag kt-card__flag--habis">Stok habis</span>
                      ) : product.stock === "terbatas" ? (
                        <span className="kt-card__flag">Stok terbatas</span>
                      ) : null}
                    </div>

                    <div className="kt-card__body">
                      <p className="kt-card__cat">
                        {categories.find((option) => option.id === product.category)?.label}
                      </p>
                      <h3 className="kt-card__name">{product.name}</h3>
                      <p className="kt-card__price">{product.priceLabel}</p>
                      <div className="kt-card__actions">
                        <button
                          type="button"
                          className="kt-btn kt-btn--quiet"
                          onClick={(event) => openDetail(product, event.currentTarget)}
                        >
                          Lihat detail
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="kt-sizeguide" id="ukuran" aria-labelledby="kt-ukuran-title">
          <div className="kt-shell kt-sizeguide__grid">
            <div>
              <h2 id="kt-ukuran-title" className="kt-display kt-sizeguide__title">
                Panduan ukuran
              </h2>
              <p className="kt-sizeguide__note">
                Semua ukuran dalam sentimeter. Kalau masih ragu, ambil satu ukuran lebih besar
                supaya potongannya tidak ketat.
              </p>
            </div>

            <div className="kt-table-wrap">
              <table className="kt-table">
                <caption>Ukuran contoh untuk atasan dan bawahan</caption>
                <thead>
                  <tr>
                    <th scope="col">Ukuran</th>
                    <th scope="col">Lingkar dada</th>
                    <th scope="col">Lingkar pinggang</th>
                    <th scope="col">Panjang</th>
                  </tr>
                </thead>
                <tbody>
                  {sizeGuide.map((row) => (
                    <tr key={row.size}>
                      <th scope="row">{row.size}</th>
                      <td>{row.chest}</td>
                      <td>{row.waist}</td>
                      <td>{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <footer className="kt-footer" id="kontak">
          <div className="kt-shell">
            <div className="kt-footer__grid">
              <div>
                <p className="kt-footer__name">Lapis</p>
                <p className="kt-footer__text">
                  Katalog pakaian yang bisa dipesan langsung lewat WhatsApp. Kami membalas pada jam
                  kerja, Senin sampai Sabtu, 09.00 sampai 17.00.
                </p>
              </div>

              <nav aria-label="Navigasi footer">
                <p className="kt-footer__label">Halaman</p>
                <div className="kt-footer__list">
                  <a href="#koleksi">Koleksi</a>
                  <a href="#ukuran">Panduan ukuran</a>
                  <a href="#kontak">Kontak</a>
                </div>
              </nav>

              <div>
                <p className="kt-footer__label">Pesan</p>
                <div className="kt-footer__list">
                  <a href={inquiryLink()} target="_blank" rel="noopener noreferrer">
                    Tanya lewat WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="kt-footer__bottom">
              <p>&copy; 2026 Lapis. Halaman contoh untuk keperluan demo.</p>
              <p>Produk, harga, dan foto bersifat ilustrasi.</p>
            </div>
          </div>
        </footer>
      </div>

      {active ? (
        <div className="kt-dialog-backdrop" onClick={closeDetail}>
          <div
            className="kt-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="kt-dialog-title"
            ref={detailRef}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="kt-dialog__head">
              <div>
                <p className="kt-card__cat">
                  {categories.find((option) => option.id === active.category)?.label}
                </p>
                <h2 id="kt-dialog-title" className="kt-dialog__title">
                  {active.name}
                </h2>
              </div>
              <button
                type="button"
                className="kt-btn kt-btn--quiet"
                ref={detailCloseRef}
                onClick={closeDetail}
                aria-label="Tutup detail produk"
              >
                <IconClose />
              </button>
            </div>

            <div className="kt-dialog__body">
              <div className="kt-dialog__media">
                <Image
                  key={active.photos[photoIndex]}
                  src={active.photos[photoIndex]}
                  alt={`Foto ${photoIndex + 1} dari ${active.name}`}
                  fill
                  sizes="(max-width: 820px) 92vw, 460px"
                  className="kt-cover"
                />
                <button
                  type="button"
                  className="kt-gallery-nav kt-gallery-nav--prev"
                  aria-label="Foto sebelumnya"
                  onClick={() => stepPhoto(-1)}
                >
                  Sebelumnya
                </button>
                <button
                  type="button"
                  className="kt-gallery-nav kt-gallery-nav--next"
                  aria-label="Foto berikutnya"
                  onClick={() => stepPhoto(1)}
                >
                  Berikutnya
                </button>
                <span className="kt-gallery-count">
                  {photoIndex + 1} / {active.photos.length}
                </span>
              </div>

              <div>
                <p className="kt-detail__price">{active.priceLabel}</p>
                <p className="kt-detail__desc">{active.description}</p>

                <dl className="kt-detail__spec">
                  <dt>Bahan</dt>
                  <dd>{active.material}</dd>
                  <dt>Stok</dt>
                  <dd>
                    {active.stock === "habis"
                      ? "Habis"
                      : active.stock === "terbatas"
                        ? "Terbatas"
                        : "Tersedia"}
                  </dd>
                </dl>

                <div className="kt-optiongroup">
                  <span className="kt-optiongroup__label" id="kt-size-label">
                    Ukuran
                  </span>
                  <div className="kt-options" role="group" aria-labelledby="kt-size-label">
                    {active.sizes.map((option) => (
                      <button
                        key={option}
                        type="button"
                        className="kt-option"
                        aria-pressed={selectedSize === option}
                        onClick={() => setSelectedSize(option)}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="kt-optiongroup">
                  <span className="kt-optiongroup__label" id="kt-color-label">
                    Warna
                  </span>
                  <div className="kt-options" role="group" aria-labelledby="kt-color-label">
                    {active.colors.map((option) => (
                      <button
                        key={option}
                        type="button"
                        className="kt-option"
                        aria-pressed={selectedColor === option}
                        onClick={() => setSelectedColor(option)}
                      >
                        <span
                          className="kt-chip__dot"
                          style={{ backgroundColor: colorHex(option) }}
                          aria-hidden="true"
                        />
                        {colorLabel(option)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="kt-detail__foot">
                  <button
                    type="button"
                    className="kt-btn kt-btn--brick"
                    onClick={addToCart}
                    disabled={active.stock === "habis"}
                  >
                    {active.stock === "habis" ? "Stok habis" : "Tambah ke keranjang"}
                  </button>
                  <a
                    className="kt-textlink"
                    href={inquiryLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Tanya soal produk ini
                  </a>
                </div>

                <p className="kt-detail__status" role="status" aria-live="polite">
                  {detailStatus}
                </p>
                <p className="kt-detail__note">
                  Produk dan harga adalah data contoh. Pesanan diteruskan ke WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {cartOpen ? (
        <div className="kt-dialog-backdrop" onClick={closeCart}>
          <div
            className="kt-dialog kt-dialog--cart"
            role="dialog"
            aria-modal="true"
            aria-labelledby="kt-cart-title"
            ref={cartRef}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="kt-dialog__head">
              <h2 id="kt-cart-title" className="kt-dialog__title">
                Keranjang
              </h2>
              <button
                type="button"
                className="kt-btn kt-btn--quiet"
                ref={cartCloseRef}
                onClick={closeCart}
                aria-label="Tutup keranjang"
              >
                <IconClose />
              </button>
            </div>

            <div className="kt-cart">
              {cart.length === 0 ? (
                <p className="kt-cart__empty">Belum ada produk di keranjang. Pilih satu dari koleksi, lalu tambahkan di sini.</p>
              ) : (
                <ul className="kt-cart__list">
                  {cart.map((line, index) => {
                    const product = products.find((item) => item.id === line.productId)
                    if (!product) return null
                    return (
                      <li key={`${line.productId}-${line.size}-${line.color}`} className="kt-cart__line">
                        <div className="kt-cart__thumb">
                          <Image
                            src={product.photos[0]}
                            alt=""
                            fill
                            sizes="64px"
                            className="kt-cover"
                          />
                        </div>
                        <div>
                          <p className="kt-cart__name">{product.name}</p>
                          <p className="kt-cart__meta">
                            {colorLabel(line.color)}, {line.size}
                          </p>
                          <div className="kt-cart__qty">
                            <button
                              type="button"
                              onClick={() => changeQuantity(index, -1)}
                              aria-label={`Kurangi jumlah ${product.name}`}
                            >
                              -
                            </button>
                            <span aria-live="polite">{line.quantity}</span>
                            <button
                              type="button"
                              onClick={() => changeQuantity(index, 1)}
                              aria-label={`Tambah jumlah ${product.name}`}
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <div>
                          <p className="kt-cart__lineprice">
                            {formatRupiah(product.price * line.quantity)}
                          </p>
                          <button
                            type="button"
                            className="kt-cart__remove"
                            onClick={() => removeLine(index)}
                          >
                            Hapus
                          </button>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              )}

              <div className="kt-cart__foot">
                <div className="kt-cart__total">
                  <span>Total</span>
                  <strong>{formatRupiah(cartTotal)}</strong>
                </div>

                <div className="kt-cart__actions">
                  <a
                    className="kt-btn kt-btn--brick"
                    href={checkoutLink(cart)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-disabled={cart.length === 0}
                    onClick={(event) => {
                      if (cart.length === 0) event.preventDefault()
                    }}
                  >
                    Pesan lewat WhatsApp
                  </a>
                  <button type="button" className="kt-btn kt-btn--outline" onClick={closeCart}>
                    Pilih produk lain
                  </button>
                </div>

                <p className="kt-cart__note">
                  Pesanan diteruskan ke WhatsApp dengan daftar item dan total. Tidak ada pembayaran di
                  halaman ini.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
