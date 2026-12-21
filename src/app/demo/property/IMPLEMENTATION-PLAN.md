# Prima Properti Motion 2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Buat hero lebih hidup dengan Motion 2 dan ganti palet WebCraft menjadi charcoal, ivory, dan kuningan tanpa keluar dari folder demo.

**Architecture:** Satu client component tetap mengelola tema, filter, dialog, galeri, dan peta. CSS scoped menetapkan token warna baru, hero foto penuh, reveal sekali, dan reduced motion. Script verifikasi membaca source dan memeriksa kontrak sebelum build.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, `next/image`, CSS variables, `IntersectionObserver`. Tanpa library animasi baru.

**Spec:** `src/app/demo/property/DESIGN.md`

## Global Constraints

- Ubah hanya file di bawah `src/app/demo/property`.
- Jangan membuat port baru, env var, rute baru, atau deploy terpisah.
- Jangan memakai komponen atau wordmark WebCraft di halaman.
- Jangan memakai slate `#0f172a` atau biru `#0369a1` dari WebCraft.
- Jangan memakai gradient, glassmorphism, glow, emoji, badge palsu, statistik palsu, testimoni palsu, atau em dash di teks UI.
- Nomor WhatsApp hanya `6285926512865` dan pesan diawali `Halo Prima Properti`.
- Data unit dinyatakan sebagai contoh di dekat konten.
- Dial visual ENERGY 2 / RHYTHM 2 / MOTION 2.
- Jangan commit, push, merge, atau mengubah file di luar folder tanpa perintah eksplisit.

## Review Focus

- Hero tanpa JavaScript: teks tetap terlihat. Test: assertion src ada `<noscript>` berisi override `[data-reveal]` di Task 3.
- Reduced motion: tidak ada reveal, transisi, atau animasi yang berjalan. Test: assertion CSS `@media (prefers-reduced-motion: reduce)` dan override `[data-reveal]` di Task 3.
- Ikon tema tanpa teks: tombol tetap punya nama aksesibel. Test: assertion `aria-label` dinamis dan tidak ada `button.textContent` di Task 2.
- Filter dinamis: kartu baru tetap mendapat reveal. Test: observer dijalankan ulang saat `visible` berubah di Task 4.
- Kontras kuningan: teks di atas CTA dan teks kuningan di atas latar memenuhi 4.5:1. Test: audit kontras light dan dark di Task 5.

---

### Task 1: Kontrak verifikasi untuk perubahan baru

**Files:**
- Modify: `verify-property-demo.mjs`

**Interfaces:**
- Consumes: file source di folder yang sama.
- Produces: assertion baru untuk palet, Motion 2, hero, dan ikon tema.

- [x] **Step 1: Tambah assertion palet dan token**

Tambah assertion: `styles` memuat `#1c1917`, `#f7f3ec`, `#a16207`, `#e3be72`, dan tidak memuat `#0f172a` atau `#0369a1`. Ganti assertion lama `--pp-on-blue` menjadi `--pp-on-accent`.

- [x] **Step 2: Tambah assertion motion**

Tambah assertion: `styles` memuat `[data-reveal]`, `data-visible="true"`, `@keyframes pp-rise-in`, dan `@media (prefers-reduced-motion: reduce)`. Pastikan tidak ada `animation-iteration-count: infinite`.

- [x] **Step 3: Tambah assertion hero dan ikon**

Tambah assertion: `experience` memuat `pp-hero__overlay`, `<noscript>`, `viewBox`, `aria-hidden="true"`, dan tidak memuat `button.textContent`. Pastikan `priority` dan `fetchPriority="high"` tetap ada.

- [x] **Step 4: Jalankan verifikasi sampai gagal**

Run dari `main-site`: `node src/app/demo/property/verify-property-demo.mjs`.
Expected: FAIL sesuai kontrak baru.

### Task 2: Token warna dan tombol tema

**Files:**
- Modify: `styles.css`
- Modify: `PropertyExperience.tsx`

**Interfaces:**
- Consumes: token lama `--pp-blue`, `--pp-on-blue`, dan state tema dari DOM.
- Produces: token `--pp-accent`, `--pp-on-accent`, serta tombol tema berbasis ikon.

- [x] **Step 1: Ganti token di `styles.css`**

Ganti semua `--pp-blue` menjadi `--pp-accent` dan `--pp-on-blue` menjadi `--pp-on-accent`. Tetapkan nilai light dan dark sesuai `DESIGN.md`. Pastikan `--pp-focus` memakai aksen yang sama.

- [x] **Step 2: Ganti tombol tema di `PropertyExperience.tsx`**

Hapus `button.textContent`. Tambah state `themeDark`, dua komponen SVG lokal `SunIcon` dan `MoonIcon`, serta `aria-label` dinamis. Ikon memakai `currentColor`, `aria-hidden="true"`, dan `focusable="false"`.

- [x] **Step 3: Sesuaikan CSS tombol tema**

Jadikan `.pp-theme-toggle` berukuran 44px persegi, `display: inline-flex`, tanpa padding teks. Hapus override `font-size` dan `padding-inline` pada breakpoint 640px.

- [x] **Step 4: Jalankan verifikasi Task 1**

Run: `node src/app/demo/property/verify-property-demo.mjs`.
Expected: PASS untuk assertion palet dan ikon.

### Task 3: Hero foto penuh danMotion 2 CSS

**Files:**
- Modify: `styles.css`
- Modify: `PropertyExperience.tsx`

**Interfaces:**
- Consumes: `properties[0].photos[0]` dan atribut `data-reveal` dari Task 4.
- Produces: hero foto penuh, overlay solid, dan aturan reveal.

- [x] **Step 1: Ubah struktur hero**

Ganti `.pp-hero__grid` dan `.pp-hero__media` dengan `.pp-hero__overlay` dan `.pp-hero__content`. Foto memakai `fill`, `priority`, `fetchPriority="high"`, dan `sizes="100vw"`. Pindahkan catatan foto ke dalam `.pp-hero__copy`.

- [x] **Step 2: Tulis CSS hero baru**

`.pp-hero` memakai `position: relative` dan `isolation: isolate`. Overlay memakai `rgba(28, 25, 23, 0.62)` sesuai `DESIGN.md`; nilai `0.72` di plan ini diganti lewat ruling di `MOTION2-LEDGER.md`. Konten berada di atas overlay dengan `z-index: 1`, tinggi minimal `clamp(520px, 78vh, 760px)`, dan lebar maksimal 1200px.

- [x] **Step 3: Tulis aturan reveal**

`[data-reveal]` mulai dari `opacity: 0` dan `translateY(12px)`. `[data-reveal][data-visible="true"]` kembali ke keadaan akhir dalam 360ms. Tambah `@keyframes pp-fade-in` dan `@keyframes pp-rise-in` untuk dialog. Tambah `<noscript>` override di komponen.

- [x] **Step 4: Jalankan verifikasi Task 1**

Run: `node src/app/demo/property/verify-property-demo.mjs`.
Expected: PASS untuk assertion motion, hero, dan reduced motion.

### Task 4: Perilaku reveal dan stagger

**Files:**
- Modify: `PropertyExperience.tsx`

**Interfaces:**
- Consumes: `visible` dari filter dan elemen `[data-reveal]`.
- Produces: atribut `data-visible="true"` sekali per elemen.

- [x] **Step 1: Tambah effect observer**

Buat effect yang mencari semua `[data-reveal]` di root demo. Jika reduced motion atau `IntersectionObserver` tidak tersedia, langsung set `data-visible="true"`. Jika tidak, amati tiap elemen, set `data-visible="true"` saat masuk viewport, lalu `unobserve`.

- [x] **Step 2: Jalankan ulang observer saat filter berubah**

Jadikan effect bergantung pada `visible`. Lewati elemen yang sudah memiliki `data-visible="true"` supaya tidak berkedip.

- [x] **Step 3: Beri delay stagger**

Tambah `style={{ transitionDelay: "..." }}` pada lima elemen hero dan empat kartu pertama. Delay 0, 40, 80, 120, dan 160ms. Jangan melebihi 160ms.

- [x] **Step 4: Jalankan verifikasi Task 1**

Run: `node src/app/demo/property/verify-property-demo.mjs`.
Expected: PASS.

### Task 5: Verifikasi penuh dan Delivery Gate

**Files:**
- Modify: `verify-property-demo.mjs` hanya bila ada kontrak tambahan yang gagal.

**Interfaces:**
- Consumes: seluruh task sebelumnya.
- Produces: bukti build, click-through, kontras, dan Delivery Gate.

- [x] **Step 1: Jalankan verifikasi, lint, dan build**

Run: `node src/app/demo/property/verify-property-demo.mjs`, lalu `npm run lint`, lalu `npm run build`.
Expected: ketiganya exit 0 dan rute `/demo/property` tetap Static.

- [x] **Step 2: Jalankan aplikasi produksi dan click-through**

Buka `/demo/property` di server produksi. Catat nav, hero CTA, filter, reset, empty state, detail, galeri, Escape, fokus kembali, peta, tema, menu mobile, reduced motion, dan WhatsApp. Ulangi di light dan dark, desktop dan mobile.

- [x] **Step 3: Audit kontras dan layout**

Ukur kontras light dan dark termasuk teks hero, CTA kuningan, dan teks di atas overlay. Periksa `scrollWidth/innerWidth` pada 390px dan tap target minimal 44px. Console harus 0 error dan 0 warning.

- [x] **Step 4: Tulis Delivery Gate antislop**

Tulis laporan PASS/FAIL per item Hard Gate, Purpose-Gate, Liveliness, dan Craftsmanship. Jika ada FAIL, perbaiki lalu ulangi Task 5 dari Step 1.

## Completion evidence

Semua task selesai. Rincian bukti source, build, matriks browser, reduced motion, click-through, console, dan Delivery Gate ada di `VERIFICATION.md`. Perubahan hanya di folder `src/app/demo/property`; tidak ada commit, push, merge, worktree baru, port baru, atau deploy terpisah.
