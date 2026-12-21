# Standalone Property Demo Design

> Spec disetujui oleh user pada 2026-11-29 setelah sesi brainstorming.

## Goal

Membuat demo properti sebagai aplikasi Next.js mandiri di dalam folder `main-site`, bukan halaman yang dibungkus layout WebCraft. Pengunjung WebCraft membuka demo di tab baru dan melihat situs klien yang berdiri sendiri.

## Keputusan yang disetujui

- Aplikasi mandiri berada di `main-site/demo-property`.
- Demo properti dibuat dulu. Lima kartu portofolio lain tetap menuju placeholder `/demo`.
- Demo memuat lima halaman: Beranda, Listing, Detail unit, Tentang, Kontak.
- Semua tombol View demo di WebCraft membuka tab baru.
- Alamat demo memakai konstanta `NEXT_PUBLIC_DEMO_PROPERTY_URL`, default `http://localhost:3001`.
- Nama klien demo adalah Prima Properti. Wordmark berupa teks, bukan logo gambar.
- Tidak ada header, footer, badge, atau strip WebCraft di dalam demo.
- Catatan kecil di footer menyatakan bahwa ini contoh website WebCraft dengan konten ilustratif.

## Arsitektur

WebCraft tetap berada di `main-site/src`. Demo properti memiliki `package.json`, `tsconfig.json`, konfigurasi Next, dan proses build sendiri. Root WebCraft tidak mengimpor kode demo. File demo lama di `src/app/demo/property`, `src/components/demo/PropertyDemo.tsx`, dan `src/data/demo-property.ts` dihapus setelah isinya dipindahkan.

Root `tsconfig.json` harus mengecualikan `demo-property/**`. Root `eslint.config.mjs` juga harus mengabaikan folder tersebut agar lint WebCraft tidak memeriksa aplikasi kedua.

## Halaman

- `/` Beranda: foto utama dengan `fetchpriority="high"`, ringkasan, tiga properti pilihan, tautan ke listing, CTA WhatsApp.
- `/listings` Listing: filter lokasi dan harga, jumlah hasil, reset, empty state, grid kartu, peta yang mengikuti unit terpilih.
- `/properties/[id]` Detail: galeri, spesifikasi, harga, peta, WhatsApp per unit, unit terkait.
- `/about` Tentang: company profile tanpa klaim, angka, atau testimoni palsu.
- `/contact` Kontak: WhatsApp saja, tanpa form palsu dan tanpa alamat karangan.
- `loading.tsx` dan `not-found.tsx` menyediakan state transisi dan state unit tidak ditemukan.

## Data dan interaksi

- Enam unit contoh dan 16 URL foto Unsplash dipindahkan dari data lama.
- Nomor WhatsApp `6285926512865`.
- Pesan WhatsApp dimulai dengan `Halo Prima Properti`, bukan `Halo WebCraft`.
- Filter memakai `<select>` native agar keyboard dan mobile sederhana.
- Galeri dialog bisa ditutup dengan Escape dan punya tombol sebelumnya serta berikutnya.
- Peta memakai iframe Google Maps tanpa API key, dengan `title`, `width`, `height`, dan `aspect-ratio`.
- Toggle tema terang dan gelap tersedia di navbar demo, keduanya harus diverifikasi.
- Semua kontrol punya nama aksesibel, focus ring terlihat, dan target sentuh minimal 44 px.

## Arah visual

Design Read: situs company profile properti untuk calon pembeli, dengan bahasa visual blok rapi berbasis navy dan blue, dial ENERGY 2 / RHYTHM 2 / MOTION 1.

- Palet navy dan blue sesuai arah brand yang sudah disetujui.
- Poppins untuk judul, Open Sans untuk teks isi.
- Tanpa gradient, glassmorphism, emoji sebagai ikon, badge palsu, statistik, atau testimoni.
- Navbar hanya menautkan lima halaman yang benar-benar ada.
- Motif identitas berupa wordmark teks Prima Properti, border tegas, dan komposisi blok.

## Verifikasi

- TDD: tulis tes Playwright merah lebih dulu, lalu implementasi sampai hijau.
- Uji lima rute, navigasi, filter, reset, empty state, WhatsApp, galeri, Escape, peta, tab baru, dark mode, keyboard, focus ring, dan tanpa overflow di 390 px serta 1440 px.
- Jalankan ulang seluruh suite Playwright WebCraft.
- Jalankan lint dan build pada kedua aplikasi.
- Jalankan Delivery Gate antislop dengan bukti sebelum menyerahkan hasil.
- Commit lokal setelah hijau. Tidak push tanpa perintah eksplisit.
