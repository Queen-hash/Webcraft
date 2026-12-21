# Design: Fitur Layanan Bisa Dibuka Satu per Satu

## Intent

Bagian `#services` terlalu panjang karena semua fitur (8–9 butir per paket) ditampilkan sekaligus. Pengunjung harus bisa memendekkan bagian ini, lalu membuka detail paket yang benar-benar diminati saja.

## Goals

- Tampilkan 3 fitur pertama untuk setiap paket.
- Sediakan tombol `Lihat lainnya` di tiap kartu; klik tombol membuka sisa fitur kartu itu dan menutup kartu lain yang sedang terbuka.
- Hanya kartu yang diklik yang memanjang; kartu lain dalam baris yang sama tidak ikut bertambah tinggi.
- Tetap bisa dipakai dengan keyboard dan pembaca layar.

## Non-goals

- Tidak mengubah harga, teks paket, CTA, atau data di `src/data/services.ts`.
- Tidak menambah animasi GSAP baru atau dependensi.
- Tidak mengubah warna/label testimoni atau bagian lain di luar `#services`.

## Anti-goals

- Semua kartu terbuka bersamaan.
- Konten tersembunyi masih bisa difokus tapi tidak terlihat.
- Kartu lain ikut memanjang karena grid `stretch`.

## Constraints

- Proyek Next.js 16 App Router; komponen sudah `"use client"` dan memakai GSAP + `useReducedMotion`.
- Warna harus memakai token semantik yang sudah ada (`text-muted-foreground`, `border-border`, dll.), tidak hard-coded terang/gelap.
- Teks dan alur bahasa Indonesia.

## Approaches

1. **Accordion di dalam kartu (dipilih).** Sisa fitur dirender hanya saat kartu terbuka. State satu `openServiceId` memastikan hanya satu kartu terbuka. Grid memakai `items-start` dan kartu tidak memakai `h-full` supaya kartu tetangga tidak ikut memanjang. Paling sederhana, aksesibilitas mudah (`aria-expanded`, `aria-controls`), dan sesuai dengan permintaan kartu yang memanjang.
2. **Panel detail di bawah grid (ditolak).** Kartu tetap pendek dan tombol membuka panel lebar. Tidak cocok karena yang diminta memanjang adalah kartu yang diklik, bukan panel terpisah.
3. **Pemotongan dengan `max-height`/CSS (ditolak).** Konten tersembunyi tetap ada di DOM dan bisa difokus, sehingga lebih sulit dibuat benar untuk keyboard.

## Keputusan Implementasi

- File yang diubah: `src/components/sections/Services.tsx`.
- State: `const [openServiceId, setOpenServiceId] = useState<string | null>(null)`.
- Konstanta: `VISIBLE_FEATURES = 3`.
- Tombol: `Lihat lainnya` saat tertutup, `Tutup` saat terbuka, dengan ikon chevron dari `lucide-react`.
- Tombol memakai `type="button"`, `aria-expanded`, `aria-controls={`service-features-${service.id}`}`.
- Daftar sisa fitur dibungkus elemen dengan `id` tersebut dan dirender hanya saat kartu terbuka.
- Grid: tambah `items-start`; hapus `h-full` dari `Card`.
- Uji dengan Playwright di 390px dan 1440px: awalnya 3 fitur per kartu, klik satu kartu hanya kartu itu yang bertambah, klik kartu lain kartu pertama menutup, tidak ada overflow horizontal, status `aria-expanded` benar.

## Diserahkan ke Builder

- Detail kecil seperti kelas Tailwind dan posisi tombol disesuaikan dengan gaya yang sudah ada.
- Jalankan build dan verifikasi visual/interaksi sebelum selesai.
