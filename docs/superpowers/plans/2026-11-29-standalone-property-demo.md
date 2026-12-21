# Standalone Property Demo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Memindahkan demo properti dari halaman WebCraft menjadi aplikasi Next.js mandiri di `main-site/demo-property`, dengan lima halaman, navbar dan footer sendiri, serta tombol View demo yang membuka tab baru.

**Architecture:** WebCraft tetap berada di `main-site/src` dan tidak mengimpor kode demo. Aplikasi `demo-property` memiliki package, konfigurasi, build, dan port sendiri. WebCraft hanya menyimpan satu URL konstanta menuju demo.

**Tech Stack:** Next.js 16.4.6, React 19.3.0, Tailwind CSS v4.3.3, TypeScript 5, ESLint 9, lucide-react 1.83.0, Playwright dari path npx yang sudah dipakai suite lama.

**Spec:** `docs/superpowers/specs/2026-11-29-standalone-property-demo-design.md`

## Global Constraints

- Port demo: `3001`. Port WebCraft: `3000`.
- URL demo: konstanta `NEXT_PUBLIC_DEMO_PROPERTY_URL`, default `http://localhost:3001`.
- Nama klien demo: `Prima Properti`. Wordmark berupa teks, tanpa logo gambar.
- Lima rute demo yang harus ada: `/`, `/listings`, `/properties/[id]`, `/about`, `/contact`.
- Enam unit contoh, 16 URL foto Unsplash yang sudah terverifikasi, nomor WA `6285926512865`.
- Pesan WA harus diawali `Halo Prima Properti`. Dilarang memakai `Halo WebCraft` di aplikasi demo.
- Semua tombol View demo di WebCraft memakai `target="_blank"` dan `rel="noopener noreferrer"`.
- Bahasa UI: Bahasa Indonesia. Tanpa em dash pada teks UI.
- Visual: navy dan blue, Poppins untuk judul, Open Sans untuk isi, ENERGY 2 / RHYTHM 2 / MOTION 1.
- Dilarang gradient, glassmorphism, emoji sebagai ikon, statistik, testimoni, badge palsu, dan form palsu.
- Harus lulus keyboard, focus ring terlihat, dark mode, mobile 390 px, dan accessibility name.
- TDD: tulis test merah, jalankan sampai gagal, implementasi, lalu jalankan sampai hijau.
- Commit lokal di setiap task. Tidak push tanpa perintah eksplisit.
- Sebelum menulis kode, baca panduan Next versi lokal di `demo-property/node_modules/next/dist/docs/`.

## Review Focus

- Klik View demo tidak boleh mengganti halaman WebCraft. Test di Task 5 memeriksa `target="_blank"` dan href eksternal.
- Pesan WhatsApp tidak boleh menyebut WebCraft. Test di Task 2 dan Task 3 memeriksa prefix `Halo Prima Properti`.
- ID unit tidak valid tidak boleh crash. Test di Task 3 memeriksa `/properties/tidak-ada` menjawab 404.
- Dark mode dan layout 390 px tidak boleh overflow atau kehilangan focus ring. Test di Task 1 dan Task 6 memeriksa keduanya.
- Demo tidak boleh memakai header atau footer WebCraft, tetapi harus punya catatan demo di footer. Test di Task 1 memeriksa keduanya.

---

### Task 1: App shell, navigasi, tema, dan halaman placeholder

**Files:**
- Create: `demo-property/package.json`
- Create: `demo-property/next.config.ts`
- Create: `demo-property/tsconfig.json`
- Create: `demo-property/eslint.config.mjs`
- Create: `demo-property/app/globals.css`
- Create: `demo-property/app/layout.tsx`
- Create: `demo-property/app/loading.tsx`
- Create: `demo-property/app/not-found.tsx`
- Create: `demo-property/components/SiteHeader.tsx`
- Create: `demo-property/components/SiteFooter.tsx`
- Create: `demo-property/components/ThemeToggle.tsx`
- Create placeholder: `demo-property/app/page.tsx`, `app/listings/page.tsx`, `app/properties/[id]/page.tsx`, `app/about/page.tsx`, `app/contact/page.tsx`
- Test: `demo-property/output/playwright/verify-app-shell.js`

**Interfaces:**
- Consumes: tidak ada.
- Produces: `SiteHeader`, `SiteFooter`, `ThemeToggle`, lima rute yang merespons 200, token CSS `--color-navy`, `--color-blue`, `--color-paper`, dan utilitas `.tap-target`.

- [ ] **Step 1: Tulis test merah `verify-app-shell.js`**

```js
const paths = ["/", "/listings", "/properties/kemang", "/about", "/contact"];
for (const path of paths) {
  const res = await page.goto(`http://localhost:3001${path}`, { waitUntil: "domcontentloaded" });
  check(`${path} returns 200`, res.status() === 200, String(res.status()));
}
const nav = await page.locator("header nav a").allTextContents();
check("nav has five real pages", nav.length === 5, JSON.stringify(nav));
check("footer has demo note", (await page.locator("footer").innerText()).includes("contoh website"));
check("demo has no WebCraft header", !(await page.locator("header").innerText()).includes("WebCraft"));
```

Tambahkan pemeriksaan toggle tema: klik tombol dengan `[data-theme-toggle]`, lalu `document.documentElement.classList.contains("dark")` berubah.

- [ ] **Step 2: Jalankan test dan pastikan gagal**

Run: `node demo-property/output/playwright/verify-app-shell.js`
Expected: FAIL karena port `3001` belum melayani aplikasi.

- [ ] **Step 3: Pasang dependency dan baca dokumentasi Next lokal**

Jalankan `npm install --prefix demo-property`. Salin pola konfigurasi dari WebCraft, lalu baca file relevan di `demo-property/node_modules/next/dist/docs/` sebelum menulis komponen.

- [ ] **Step 4: Implementasi shell dan placeholder halaman**

Buat konfigurasi dengan skrip `dev`, `build`, `start` memakai port `3001`. `next.config.ts` memuat `images.remotePatterns` untuk `images.unsplash.com` dan aturan Tailwind Turbopack. `globals.css` memuat `@import "tailwindcss"` dan token warna. Header berisi wordmark Prima Properti plus empat tautan nyata. Footer berisi wordmark dan catatan demo kecil. ThemeToggle memakai class `dark` pada `<html>`.

- [ ] **Step 5: Jalankan test sampai hijau**

Run: `node demo-property/output/playwright/verify-app-shell.js`
Expected: PASS semua check, lima rute 200, dua tema berfungsi.

- [ ] **Step 6: Commit**

```bash
git add demo-property docs/superpowers
git commit -m "feat: scaffold standalone property demo shell"
```

---

### Task 2: Data properti dan halaman listing dengan filter

**Files:**
- Create: `demo-property/lib/properties.ts`
- Create: `demo-property/lib/whatsapp.ts`
- Create: `demo-property/components/PropertyCard.tsx`
- Create: `demo-property/components/PropertyFilters.tsx`
- Create: `demo-property/components/MapEmbed.tsx`
- Modify: `demo-property/app/listings/page.tsx`
- Test: `demo-property/output/playwright/verify-listings.js`

**Interfaces:**
- Consumes: `SiteHeader`, `SiteFooter`, token CSS dari Task 1.
- Produces: `Property`, `properties`, `locationOptions`, `priceOptions`, `whatsappLink(property: Property): string`, elemen `[data-property-card]`, `[data-property-filter-location]`, `[data-property-filter-price]`, `[data-property-reset]`, `[data-property-map]`.

- [ ] **Step 1: Tulis test merah `verify-listings.js`**

```js
check("initial: 6 cards", await page.locator("[data-property-card]").count() === 6);
await page.selectOption("[data-property-filter-location]", "jakarta-selatan");
check("location filter narrows to 2", await page.locator("[data-property-card]").count() === 2);
await page.selectOption("[data-property-filter-price]", "gt2");
check("combined filters narrow to 1", await page.locator("[data-property-card]").count() === 1);
await page.click("[data-property-reset]");
check("reset restores 6", await page.locator("[data-property-card]").count() === 6);
const wa = await page.locator("[data-property-card] a[href^='https://wa.me/']").first().getAttribute("href");
check("WA uses Prima Properti", wa.includes("Rumah%20Mewah%20Kemang") && wa.includes("Halo%20Prima%20Properti"), wa);
```

Tambahkan empty state dengan kombinasi `jakarta-selatan` dan `lt1`, serta pemeriksaan `iframe[title]` berubah setelah klik tombol peta pada kartu ketiga.

- [ ] **Step 2: Jalankan test dan pastikan gagal**

Run: `node demo-property/output/playwright/verify-listings.js`
Expected: FAIL karena selektor filter belum ada.

- [ ] **Step 3: Implementasi data dan helper**

Pindahkan enam unit dan 16 URL foto dari data lama. `whatsappLink` memakai nomor `6285926512865` dan pesan `Halo Prima Properti, saya tertarik dengan ${title} di ${locationLabel}. Boleh info lebih lanjut?`.

- [ ] **Step 4: Implementasi halaman listing**

Halaman client component memakai `useState` untuk lokasi, harga, dan unit terpilih. Filter memakai `<select>` native. Tombol reset mengembalikan keduanya ke `all`. Empty state muncul saat hasil nol. `MapEmbed` memakai iframe `https://www.google.com/maps?q=${lat},${lng}&z=15&output=embed` dengan `title`, `width`, `height`, dan `aspect-ratio`.

- [ ] **Step 5: Jalankan test sampai hijau**

Run: `node demo-property/output/playwright/verify-listings.js`
Expected: PASS, termasuk WA dan peta.

- [ ] **Step 6: Commit**

```bash
git add demo-property/lib demo-property/components demo-property/app/listings demo-property/output
git commit -m "feat: add property listing and filters"
```

---

### Task 3: Halaman detail unit dan galeri

**Files:**
- Create: `demo-property/app/properties/[id]/page.tsx`
- Create: `demo-property/components/GalleryDialog.tsx`
- Modify: `demo-property/lib/properties.ts`
- Test: `demo-property/output/playwright/verify-property-detail.js`

**Interfaces:**
- Consumes: `properties`, `whatsappLink`, `MapEmbed` dari Task 2.
- Produces: `getProperty(id: string): Property | undefined`, enam rute detail statis, elemen `[data-gallery-dialog]`, `[data-gallery-next]`, `[data-property-map]`.

- [ ] **Step 1: Tulis test merah `verify-property-detail.js`**

```js
const res = await page.goto("http://localhost:3001/properties/kemang", { waitUntil: "domcontentloaded" });
check("detail returns 200", res.status() === 200, String(res.status()));
check("detail shows title", (await page.locator("h1").innerText()).includes("Rumah Mewah Kemang"));
const before = await page.locator("[data-gallery-image]").getAttribute("src");
await page.click("[data-gallery-next]");
const after = await page.locator("[data-gallery-image]").getAttribute("src");
check("gallery next changes image", before !== after, `${before} -> ${after}`);
await page.keyboard.press("Escape");
check("Escape closes gallery", !(await page.locator("[data-gallery-dialog]").isVisible()));
const map = await page.locator("iframe[data-property-map]").getAttribute("src");
check("map follows unit", map.includes("-6.2607,106.8115"), map);
```

Tambahkan loop enam id, pengecekan WA, minimal dua unit terkait, dan `/properties/tidak-ada` menjawab 404.

- [ ] **Step 2: Jalankan test dan pastikan gagal**

Run: `node demo-property/output/playwright/verify-property-detail.js`
Expected: FAIL karena elemen galeri belum ada.

- [ ] **Step 3: Implementasi `getProperty` dan halaman detail**

Tambahkan `getProperty` di `lib/properties.ts`. Gunakan `generateStaticParams` untuk enam id. Panggil `notFound()` untuk id tidak dikenal. Tampilkan galeri, spesifikasi, harga, peta, CTA WA, dan unit terkait.

- [ ] **Step 4: Implementasi `GalleryDialog`**

Gunakan dialog dengan tombol sebelumnya dan berikutnya, `aria-label` pada tombol ikon, `alt` deskriptif pada gambar, dan penutupan lewat Escape.

- [ ] **Step 5: Jalankan test sampai hijau**

Run: `node demo-property/output/playwright/verify-property-detail.js`
Expected: PASS, termasuk 404 untuk id palsu.

- [ ] **Step 6: Commit**

```bash
git add demo-property/app/properties demo-property/components/GalleryDialog.tsx demo-property/lib demo-property/output
git commit -m "feat: add property detail and gallery"
```

---

### Task 4: Halaman Beranda, Tentang, dan Kontak

**Files:**
- Modify: `demo-property/app/page.tsx`
- Modify: `demo-property/app/about/page.tsx`
- Modify: `demo-property/app/contact/page.tsx`
- Create: `demo-property/components/FeaturedProperties.tsx`
- Test: `demo-property/output/playwright/verify-content-pages.js`

**Interfaces:**
- Consumes: `properties`, `whatsappLink`, `SiteFooter` dari task sebelumnya.
- Produces: tiga kartu pilihan di beranda, tautan ke `/listings`, satu tautan WA di kontak.

- [ ] **Step 1: Tulis test merah `verify-content-pages.js`**

```js
check("home has h1", await page.locator("main h1").count() === 1);
const hero = page.locator("main img").first();
check("hero is eager with high priority", await hero.getAttribute("fetchpriority") === "high" && await hero.getAttribute("loading") !== "lazy");
check("home has three featured cards", await page.locator("[data-featured-card]").count() === 3);
check("home links to listings", await page.locator("main a[href='/listings']").count() >= 1);
const aboutText = await page.locator("main").innerText();
check("about has no fake claims", !/(tahun berdiri|jumlah karyawan|penghargaan|testimoni)/i.test(aboutText));
check("contact has no fake form", await page.locator("main form").count() === 0);
check("contact has WA", (await page.locator("main a[href^='https://wa.me/6285926512865']").count()) === 1);
```

- [ ] **Step 2: Jalankan test dan pastikan gagal**

Run: `node demo-property/output/playwright/verify-content-pages.js`
Expected: FAIL karena konten placeholder belum diganti.

- [ ] **Step 3: Implementasi tiga halaman**

Beranda memakai foto properti pertama sebagai hero dan tiga unit pertama sebagai featured. Tentang hanya menjelaskan struktur layanan tanpa angka atau testimoni. Kontak hanya memuat CTA WhatsApp dan tautan ke listing. Semua teks memakai Bahasa Indonesia dan tidak memakai em dash.

- [ ] **Step 4: Jalankan test sampai hijau**

Run: `node demo-property/output/playwright/verify-content-pages.js`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add demo-property/app demo-property/components/FeaturedProperties.tsx demo-property/output
git commit -m "feat: add property demo content pages"
```

---

### Task 5: Integrasi WebCraft ke demo mandiri

**Files:**
- Create: `src/lib/demo-links.ts`
- Modify: `src/components/sections/Portfolio.tsx`
- Modify: `output/playwright/verify-demo-page.js`
- Modify: `tsconfig.json`
- Modify: `eslint.config.mjs`
- Modify: `next.config.ts`
- Delete: `src/app/demo/property/page.tsx`, `src/components/demo/PropertyDemo.tsx`, `src/data/demo-property.ts`
- Test: `output/playwright/verify-demo-page.js`

**Interfaces:**
- Consumes: `DEMO_PROPERTY_URL` dari `src/lib/demo-links.ts`.
- Produces: kartu properti dengan href eksternal, lima kartu lain dengan href `/demo`, semuanya membuka tab baru.

- [ ] **Step 1: Ubah test lama menjadi merah**

Ganti assertion lama dengan:

```js
check(
  "property card opens standalone demo in new tab",
  ctas[0].href === "http://localhost:3001" && ctas[0].target === "_blank",
  JSON.stringify(ctas[0])
);
check(
  "other cards open placeholder in new tab",
  ctas.slice(1).every((c) => c.href === "/demo" && c.target === "_blank"),
  JSON.stringify(ctas.slice(1))
);
check("all CTAs keep rel noopener", ctas.every((c) => c.rel.includes("noopener")), JSON.stringify(ctas.map((c) => c.rel)));
```

- [ ] **Step 2: Jalankan test dan pastikan gagal**

Run: `node output/playwright/verify-demo-page.js`
Expected: FAIL karena kartu masih menuju `/demo/property` dan tanpa `target`.

- [ ] **Step 3: Implementasi konstanta dan kartu**

`src/lib/demo-links.ts` mengekspor `DEMO_PROPERTY_URL = process.env.NEXT_PUBLIC_DEMO_PROPERTY_URL ?? "http://localhost:3001"`. Di `Portfolio.tsx`, properti memakai konstanta tersebut, lima kartu lain memakai `/demo`. Semua `Link` memakai `target="_blank"` dan `rel="noopener noreferrer"`. Teks `View demo` dan ikon `Eye` tetap.

- [ ] **Step 4: Bersihkan WebCraft dan konfigurasi**

Hapus tiga file demo lama. Tambahkan `demo-property/**` ke `exclude` pada `tsconfig.json` dan `globalIgnores` pada `eslint.config.mjs`. Hapus `images.remotePatterns` dari `next.config.ts` WebCraft jika tidak ada lagi pemakaian Unsplash di `src`.

- [ ] **Step 5: Jalankan test sampai hijau**

Run: `node output/playwright/verify-demo-page.js`
Expected: PASS 14/14.

- [ ] **Step 6: Commit**

```bash
git add src/lib/demo-links.ts src/components/sections/Portfolio.tsx output/playwright/verify-demo-page.js tsconfig.json eslint.config.mjs next.config.ts
git add -u src/app/demo/property src/components/demo src/data/demo-property.ts
git commit -m "feat: link portfolio cards to standalone demo"
```

---

### Task 6: Verifikasi penuh, Delivery Gate, dan commit akhir

**Files:**
- Create: `demo-property/output/playwright/verify-delivery-gate.js`
- Modify: file apa pun yang gagal pada gate
- Test: seluruh suite WebCraft dan demo

**Interfaces:**
- Consumes: semua aplikasi dan test dari Task 1 sampai Task 5.
- Produces: bukti PASS/FAIL Delivery Gate dan laporan akhir.

- [ ] **Step 1: Tulis script gate**

Script Node memeriksa: tidak ada em dash di source demo, lima rute 200, tanpa overflow 390 px dan 1440 px, kontras teks WCAG AA, nama aksesibel pada kontrol, `alt` pada gambar, cursor pointer, keyboard filter, focus ring nyata, Escape menutup dialog, dark mode, reduced motion, serta `width` dan `height` pada iframe dan gambar.

- [ ] **Step 2: Jalankan lint dan build kedua aplikasi**

Run:

```bash
cd /d D:\Googlescrapping\main-site && npx eslint . && npm run build
cd /d D:\Googlescrapping\main-site\demo-property && npx eslint . && npm run build
```

Expected: exit 0 pada keduanya, WebCraft tidak lagi membangun `/demo/property`, demo membangun lima rute plus halaman utilitas.

- [ ] **Step 3: Jalankan seluruh suite Playwright**

Run WebCraft: semua `verify-*.js` di `main-site/output/playwright` dan `verify-order-query.js`.
Run demo: semua `verify-*.js` di `main-site/demo-property/output/playwright`.
Expected: semua exit 0.

- [ ] **Step 4: Jalankan Delivery Gate dan perbaiki temuan**

Run: `node demo-property/output/playwright/verify-delivery-gate.js`
Expected: PASS semua item. Jika FAIL, perbaiki di source, ulangi lint, build, dan suite terkait.

- [ ] **Step 5: Commit akhir**

```bash
git add demo-property/output/playwright/verify-delivery-gate.js
git add -u demo-property
git commit -m "test: verify standalone property demo delivery"
```

- [ ] **Step 6: Lapor ke user**

Lapor ringkas Bahasa Indonesia berisi rute baru, alamat `http://localhost:3001`, daftar suite hijau, ringkasan Delivery Gate, dan status commit lokal. Jangan push.
