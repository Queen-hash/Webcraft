import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

const read = (name) => readFileSync(new URL(`./${name}`, import.meta.url), "utf8")

const data = read("data.ts")
const page = read("page.tsx")
const styles = read("styles.css")
const experience = read("PropertyExperience.tsx")
const stylesLower = styles.toLowerCase()

const count = (text, pattern) => (text.match(pattern) ?? []).length

assert.equal(count(data, /^\s{4}id: "/gm), 6, "data.ts harus memuat enam unit properti")

const locationBlock = data.match(/export const locationOptions[\s\S]*?\nexport const priceOptions/)?.[0] ?? ""
assert.equal(count(locationBlock, /value: "/g), 4, "locationOptions harus memuat empat pilihan")
assert.match(locationBlock, /value: "all"/, "locationOptions harus memuat opsi all")

const priceBlock = data.match(/export const priceOptions[\s\S]*?\nexport const properties/)?.[0] ?? ""
assert.equal(count(priceBlock, /value: "/g), 4, "priceOptions harus memuat empat pilihan")
assert.match(priceBlock, /value: "all"/, "priceOptions harus memuat opsi all")

assert.ok(!data.includes("badge"), "data contoh tidak boleh memuat badge")
assert.match(data, /const whatsappNumber = "6285926512865"/, "nomor WhatsApp harus tepat")
assert.match(data, /Halo Prima Properti/, "pesan WhatsApp harus diawali Halo Prima Properti")
assert.match(data, /https:\/\/wa\.me\/\$\{whatsappNumber\}/, "whatsappLink harus memakai nomor bersama")

assert.match(page, /title: \{ absolute:/, "metadata harus memakai title absolute")
assert.ok(!/from "@\/components\/demo\/PropertyDemo"/.test(page), "page tidak boleh memakai PropertyDemo")
for (const name of ["Badge", "Button", "Card", "Dialog"]) {
  assert.ok(!page.includes(`@/components/ui/${name}`), `page tidak boleh memakai UI WebCraft ${name}`)
}
assert.match(page, /data-prima-demo/, "page harus memuat wrapper data-prima-demo")

assert.match(styles, /body:has\(\[data-prima-demo\]\)/, "CSS harus menetralisir layout WebCraft")
assert.ok(!styles.includes("backdrop-filter"), "CSS tidak boleh memakai glassmorphism")
assert.ok(!styles.includes("linear-gradient"), "CSS tidak boleh memakai gradient default")

for (const token of [
  "data-property-filter-location",
  "data-property-filter-price",
  "data-property-reset",
  "data-property-card",
  "data-property-detail",
  "data-property-map",
  "data-property-gallery-next",
  "Escape",
  "previousFocus",
  'aria-modal="true"',
]) {
  assert.ok(experience.includes(token), `PropertyExperience.tsx harus memuat ${token}`)
}

assert.match(experience, /priority[\s\S]*?fetchPriority="high"/, "foto hero harus punya fetch priority tinggi")
assert.match(experience, /sizes="100vw"/, "foto hero harus memakai lebar penuh")
assert.match(experience, /<iframe[\s\S]*?width=/, "iframe peta harus punya width")
assert.match(experience, /<iframe[\s\S]*?height=/, "iframe peta harus punya height")

for (const [name, text] of Object.entries({ data, page, styles, experience })) {
  assert.ok(!text.includes("—"), `${name} tidak boleh memuat em dash`)
}

assert.ok(!page.includes("WebCraft"), "page tidak boleh memuat identitas WebCraft")
assert.match(page, /authors: \[\{ name: "Prima Properti" \}\]/, "metadata harus mengganti author")
assert.match(page, /siteName: "Prima Properti"/, "metadata harus mengganti site name")
assert.match(styles, /\.pp-menu-button \{\s*min-height: 44px/, "tombol header harus memenuhi target 44px")
assert.match(styles, /\.pp-brand \{\s*display: inline-flex;\s*flex-shrink: 0;\s*min-height: 44px/, "tautan brand harus memenuhi target 44px")
assert.match(styles, /\.pp-nav a \{\s*display: inline-flex;\s*min-width: 44px;\s*min-height: 44px/, "tautan nav harus memenuhi target 44px")
assert.match(styles, /\[data-prima-demo\] \.pp-btn--primary \{\s*color: var\(--pp-on-accent\)/, "CTA utama harus memakai warna teks kontras")
assert.match(styles, /\[data-prima-demo\] :disabled/, "kontrol nonaktif harus punya state jelas")
assert.match(styles, /\[data-prima-demo\] \.pp-btn:active/, "tombol harus punya state active")
assert.match(experience, /Tidak ada unit yang cocok dengan filter saat ini\./, "peta harus punya empty state")
assert.ok(!styles.includes("html.dark"), "demo properti harus satu tema, tanpa mode gelap")
assert.ok(!experience.includes("toggleTheme"), "demo properti tidak boleh mengubah tema host")

for (const color of ["#1c1917", "#f7f3ec", "#a16207"]) {
  assert.ok(stylesLower.includes(color), `palet ${color} harus dipakai di styles.css`)
}
for (const color of ["#0f172a", "#0369a1"]) {
  assert.ok(!stylesLower.includes(color), `styles.css tidak boleh memakai warna WebCraft ${color}`)
}
assert.ok(!stylesLower.includes("--pp-blue"), "token lama --pp-blue harus dihapus")
assert.ok(!stylesLower.includes("--pp-on-blue"), "token lama --pp-on-blue harus dihapus")
assert.match(styles, /--pp-accent:/, "token aksen baru harus tersedia")
assert.match(styles, /--pp-on-accent:/, "token teks di atas aksen harus tersedia")
assert.match(styles, /--pp-accent-text:/, "token aksen untuk teks kecil harus tersedia")
assert.match(styles, /--pp-on-hero-muted:/, "token teks kecil di atas foto hero harus tersedia")
assert.match(styles, /\.pp-hero__lead \{[\s\S]*?color: var\(--pp-on-hero-muted\)/, "paragraf hero harus memakai teks kontras")

assert.match(styles, /\[data-reveal\]/, "CSS harus menyediakan state awal reveal")
assert.match(styles, /data-visible="true"/, "CSS harus menyediakan state akhir reveal")
assert.match(styles, /@keyframes pp-fade-in/, "backdrop harus punya transisi masuk")
assert.match(styles, /@keyframes pp-rise-in/, "dialog harus punya transisi masuk")
assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/, "reduced motion harus dihormati")
assert.ok(!stylesLower.includes("animation-iteration-count: infinite"), "motion tidak boleh berulang tanpa henti")

assert.match(experience, /IntersectionObserver/, "reveal harus memakai IntersectionObserver")
assert.match(experience, /matchMedia\("\(prefers-reduced-motion: reduce\)"\)/, "reduced motion harus dicek di JavaScript")
assert.match(experience, /data-visible/, "observer harus menandai elemen yang terlihat")
assert.match(experience, /transitionDelay/, "hero dan kartu harus punya stagger ringan")
assert.match(experience, /unobserve/, "reveal harus sekali per elemen")

assert.match(experience, /pp-hero__overlay/, "hero harus punya overlay solid")
assert.match(experience, /<noscript>/, "konten reveal harus tetap tampil tanpa JavaScript")
assert.match(experience, /aria-hidden="true"/, "ikon dekoratif harus disembunyikan dari pembaca layar")

console.log("PASS: data contoh, shell, palet, Motion 2, hero, dan aksesibilitas")
