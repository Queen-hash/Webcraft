# Collapsible Service Features Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show only the first 3 features per service card, with a `Lihat lainnya` button that expands only the clicked card and collapses any other open card.

**Architecture:** One piece of state in the already-client `Services` component holds the open service id. Feature items beyond the first three are conditionally rendered. The card grid switches to `items-start` and cards stop using `h-full`, so an expanded card does not stretch its neighbors. A Playwright script pins the behavior at desktop and mobile widths.

**Tech Stack:** Next.js 16 App Router, React, TypeScript, Tailwind CSS, lucide-react, Playwright (`output/playwright/verify-services-accordion.js`).

**Spec:** `docs/superpowers/specs/2026-11-29-services-collapsible-features-design.md`

## Global Constraints

- Bahasa Indonesia; label tombol `Lihat lainnya` / `Tutup`.
- Warna memakai token semantik yang sudah ada (`text-muted-foreground`, `border-border`, dll.), bukan hard-coded terang/gelap.
- Next.js 16 App Router; komponen sudah `"use client"` dan memakai GSAP + `useReducedMotion`.
- Tidak menambah dependensi dan tidak mengubah `src/data/services.ts`.
- Server production berjalan di port 3000; matikan sebelum `npm run build`, lalu nyalakan lagi sebelum verifikasi.

## Review Focus

- Render awal di 1440px: 4 kartu, masing-masing tepat 3 fitur, semua tombol bertuliskan `Lihat lainnya` dan `aria-expanded="false"` → dicek di Step 2 dan Step 5.
- Klik kartu pertama: hanya kartu itu yang menjadi 8 fitur; kartu lain tetap 3; tepat satu `aria-expanded="true"` → dicek di Step 2 dan Step 5.
- Klik kartu kedua saat kartu pertama terbuka: kartu pertama kembali ke 3 fitur, kartu kedua menjadi 9 fitur, tidak pernah dua kartu terbuka → dicek di Step 2 dan Step 5.
- Keyboard: Tab ke tombol lalu Enter mengubah status; konten yang tertutup tidak ada di DOM sehingga tidak bisa difokus → dicek di Step 5.
- Layar 390px: tidak ada overflow horizontal, dan tinggi kartu tetangga tidak berubah saat satu kartu dibuka → dicek di Step 5.

---

### Task 1: Accordion fitur di kartu layanan

**Files:**
- Modify: `src/components/sections/Services.tsx`
- Create: `output/playwright/verify-services-accordion.js`

**Interfaces:**
- Consumes: `services` dari `@/data/services`; tiap entri punya `id: string` dan `features: string[]`. Jumlah fitur saat ini: `[8, 9, 9, 9]`.
- Produces: tombol di dalam tiap `[data-service-card]` dengan `aria-controls="service-features-${id}"`, `aria-expanded`, dan teks `Lihat lainnya` / `Tutup`; elemen daftar sisa fitur hanya ada saat kartu terbuka.

- [ ] **Step 1: Tulis test Playwright yang gagal**

Buat `output/playwright/verify-services-accordion.js` dengan pola `chromium.launch()`, `check(name, ok, detail)`, dan `process.exit(failed ? 1 : 0)` seperti skrip verifikasi lain di folder yang sama. gunakan `require("C:/Users/user/AppData/Local/npm-cache/_npx/31e32ef8478fbf80/node_modules/playwright")`.

Assertions yang harus ada (jumlah fitur dari `src/data/services.ts`: `[8, 9, 9, 9]`):
- Halaman `http://localhost:3000` pada viewport 1440x900, setelah `waitForTimeout(1200)`: `document.querySelectorAll("#services [data-service-card]").length === 4`; tiap kartu punya `ul li` sebanyak 3; tiap tombol `[aria-controls^="service-features-"]` berteks `Lihat lainnya` dan `aria-expanded === "false"`; tidak ada elemen `[id^="service-features-"]`.
- Klik tombol kartu pertama: jumlah `li` menjadi `[8,3,3,3]`; tepat satu tombol `aria-expanded === "true"`; tombol kartu pertama berteks `Tutup`; tombol lain tetap `Lihat lainnya`.
- Klik tombol kartu kedua: jumlah `li` menjadi `[3,9,3,3]`; hanya kartu kedua yang `aria-expanded === "true"`.
- Klik tombol kartu kedua lagi: semua kartu kembali `[3,3,3,3]`; tidak ada `aria-expanded="true"`.
- Tekan Enter pada tombol kartu pertama setelah `focus()`, lalu Enter lagi; status berubah `true` lalu `false`.
- Halaman `http://localhost:3000` pada viewport 390x844: `document.documentElement.scrollWidth - window.innerWidth <= 1` sebelum dan sesudah klik; tinggi `[data-service-card]` kedua sebelum dan sesudah klik kartu pertama selisihnya `<= 1` px.

- [ ] **Step 2: Jalankan test untuk memastikan gagal pada build lama**

Jalankan: `cmd /c "cd /d D:\Googlescrapping\main-site && node output\playwright\verify-services-accordion.js"`

Expected: FAIL pada pemeriksaan render awal (kartu masih menampilkan 8–9 fitur dan tidak ada tombol accordion).

- [ ] **Step 3: Implementasikan accordion di `src/components/sections/Services.tsx`**

- Tambah `useState` ke import `react` dan `ChevronDown`, `ChevronUp` ke import `lucide-react`.
- Tambah `const VISIBLE_FEATURES = 3` dan `const [openServiceId, setOpenServiceId] = useState<string | null>(null)` di dalam `Services`.
- Grid: `className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 sm:gap-7 xl:grid-cols-4"`.
- `Card`: hapus `h-full` dari `cn("relative flex h-full flex-col", ...)`, menjadi `cn("relative flex flex-col", ...)`.
- Ganti blok `<ul>` di `CardContent` dengan:
  - `const visibleFeatures = service.features.slice(0, VISIBLE_FEATURES)`
  - `const hiddenFeatures = service.features.slice(VISIBLE_FEATURES)`
  - `const isOpen = openServiceId === service.id`
  - satu `<ul>` berisi `visibleFeatures.map(...)` dengan markup `<li>` yang sama persis seperti sekarang (termasuk Tooltip SEO).
  - `<div id={`service-features-${service.id}`} className={isOpen ? "mt-2.5 space-y-2.5" : "hidden"}>` berisi `hiddenFeatures.map(...)` dengan markup `<li>` yang sama. Gunakan `hidden` agar tidak bisa difokus saat tertutup.
  - tombol di bawah daftar: `<button type="button" aria-expanded={isOpen} aria-controls={`service-features-${service.id}`} onClick={() => setOpenServiceId(isOpen ? null : service.id)} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-foreground">`, teks persis `Lihat lainnya` saat tertutup dan `Tutup` saat terbuka, diikuti `<ChevronUp>` / `<ChevronDown>` dengan `aria-hidden="true"`.
- Jangan mengubah harga, CTA, tooltip, atau data paket.

- [ ] **Step 4: Build ulang dan nyalakan server**

Jalankan berurutan:
```cmd
npx --yes kill-port 3000
cd /d D:\Googlescrapping\main-site && npm run build
```
Lalu jalankan `npm run start` di `D:\Googlescrapping\main-site` sebagai background process.

Expected: build sukses, 3 route statis (`/`, `/_not-found`, `/order`), server siap di `http://localhost:3000`.

- [ ] **Step 5: Jalankan test sampai lulus**

Jalankan: `cmd /c "cd /d D:\Googlescrapping\main-site && node output\playwright\verify-services-accordion.js"`

Expected: semua checks PASS, termasuk keyboard dan mobile.

- [ ] **Step 6: Jalankan regresi yang sudah ada**

Jalankan:
```cmd
cd /d D:\Googlescrapping\main-site && node output\playwright\verify-content.js && node output\playwright\verify-layout.js && node output\playwright\verify-interactions.js && node output\playwright\verify-cta-contrast.js
```

Expected: `verify-content.js` 12/12, `verify-layout.js` 18/18, `verify-interactions.js` 12/12, `verify-cta-contrast.js` 8/8.

- [ ] **Step 7: Commit hanya file yang terkait**

Jalankan dari `D:\Googlescrapping`:
```bash
git add main-site/src/components/sections/Services.tsx main-site/output/playwright/verify-services-accordion.js main-site/docs/superpowers/specs/2026-11-29-services-collapsible-features-design.md main-site/docs/superpowers/plans/2026-11-29-services-collapsible-features.md
git commit -m "feat: collapse service features per card"
```

Expected: commit hanya berisi empat file tersebut; perubahan lain di root tetap tidak ter-stage.
