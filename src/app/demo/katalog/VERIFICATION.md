# Lapis verification and Delivery Gate

Tanggal: 19 Desember 2026. Target: `src/app/demo/katalog` di aplikasi WebCraft yang sama, ditambah satu tautan kartu di `src/components/sections/Portfolio.tsx` dan satu kartu di `src/app/demo/page.tsx`.

Antislop aktif: **during** (pilihan sesi ini, dari permintaan "gunakan skills anti-slop untuk memperbagus hasilnya").

## Bukti source dan build

| Pemeriksaan | Perintah | Hasil |
| --- | --- | --- |
| Typecheck | `npx tsc --noEmit` | exit 0 |
| Lint | `npx eslint src/app/demo` | exit 0 |
| Build | `npx next build` | exit 0, `/demo/katalog` berstatus `○ (Static)` |
| Route | output build | 17 route, termasuk `/demo/katalog` |
| Em dash | pencarian `—` di folder katalog | 0 kecocokan |

## Matriks browser

Diukur dengan Playwright pada 1440x900 dan 390x844.

| Viewport | overflow | console error | kartu | header situs |
| --- | --- | --- | --- | --- |
| 1440x900 | tidak | 0 | 12 | `none` |
| 390x844 | tidak | 0 | 12 | `none` |

Kontras teks terukur: hero lead 4.98:1, caption 4.98:1, kategori kartu 4.98:1, harga kartu 16.75:1, hasil filter 4.98:1, catatan ukuran 4.98:1, footer 4.98:1, tombol ink 17.20:1, label field 4.98:1. Semua di atas 4.5:1.

## Interaksi

- **Filter kategori**: pilih Atasan, kartu turun dari 12 ke 5, teks hasil jadi "Menampilkan 5 dari 12 produk contoh."
- **Filter ukuran**: tambah XL, hasil tetap 5 (semua atasan punya XL).
- **Pencarian tanpa hasil**: isi "zzzz", empty state muncul dengan tombol Reset filter.
- **Reset filter**: kartu kembali 12.
- **Dialog detail**: klik Lihat detail membuka dialog, judul "Kaos Katun Berat".
- **Tambah ke keranjang**: status "Kaos Katun Berat ditambahkan ke keranjang.", badge keranjang jadi 1.
- **Escape**: dialog tertutup.
- **Keranjang**: terbuka, total Rp 189.000, tombol tambah jumlah mengubah total jadi Rp 378.000.
- **Checkout**: tautan mengarah ke `https://wa.me/6285926512865` dengan daftar item dan total.
- **Reduced motion**: transition duration 1e-05s.

## Navigasi silang

Diuji di dark dan light: `/demo/katalog` → klik "Konsultasi website ini" → `/order?service=product-catalog` → klik "Kembali ke beranda".

| Mode | Demo | Order | Beranda |
| --- | --- | --- | --- |
| dark | header `none`, body `rgb(244,241,234)` | header `block`, body `rgb(2,6,23)`, main `rgb(2,6,23)` | header `block`, main `rgb(2,6,23)`, radius `0 0 32px 32px` |
| light | header `none`, body `rgb(244,241,234)` | header `block`, body `rgb(248,250,252)`, main `rgb(248,250,252)` | header `block`, main `rgb(248,250,252)`, radius `0 0 32px 32px` |

Selector `:has([data-katalog]:not([style*="display: none"]))` mencegah state demo nyangkut setelah pindah halaman.

## Delivery Gate antislop

Design Read: katalog pakaian untuk pembeli yang membandingkan produk, bahasa visual editorial rapi, dial ENERGY 2 / RHYTHM 3 / MOTION 1, dinyatakan di `DESIGN.md`.

### Block 1, Hard Gate

- R-02 PASS: tidak ada em dash di folder katalog.
- R-03 PASS: overflow 1440/1440 dan 390/390. Grid turun ke 1 kolom di bawah 560px.
- R-17 PASS: tidak ada statistik; harga produk adalah data contoh yang diberi label.
- R-18 PASS: tidak ada testimoni, avatar, atau nama tokoh fiktif.
- R-23 PASS: tidak ada logo, avatar, statistik, testimoni, atau struktur nav baru tanpa izin. Foto memakai URL Unsplash yang sudah diizinkan.
- R-24 PASS: ketiga tautan nav menuju section yang ada; tautan footer juga menuju section yang ada.
- R-25 PASS: kontras minimum 4.98:1.
- R-26 PASS: filter, pencarian, urutan, dialog, galeri, keranjang, checkout, dan menu mobile semuanya berubah status saat digunakan.
- R-27 PASS: empty state saat filter tidak cocok, state keranjang kosong, status stok habis. Loading dan error tidak dibuat karena data lokal statis tanpa fetch.
- R-28 PASS: tidak ada FAQ.
- R-32 PASS: Tab, Enter, Escape, focus trap di dua dialog, fokus kembali ke tombol pembuka.
- R-33 PASS: tidak ada skrip eksternal yang menulis source atau CSS.
- R-34 PASS: halaman sengaja hanya mode terang; tidak ada tema gelap yang rusak.
- R-35 PASS: build dijalankan, semua kontrol diuji, console bersih.
- R-36 PASS: tidak ada klaim keamanan, kepatuhan, performa, atau pelanggan.
- R-37 PASS: `DESIGN.md` berisi direction dan dial.
- R-38 PASS: produk, harga, dan foto diberi label contoh di hero, dialog, dan footer.
- R-39 PASS: `cursor: pointer`, native `a`/`button`, hover/active/disabled, nama aksesibel, alt gambar, `lang`, judul unik, landmark, satu `h1`, dan reduced motion dihormati.
- R-40 PASS: hero `priority` dan `fetchPriority="high"`, media `fill` dengan ruang cadangan ber-`aspect-ratio`, tanpa skrip pihak ketiga yang memblokir render.

### Block 2, Purpose-Gate

- R-01 PASS: tanpa gradient, glow, atau orb; warna dari palet putih tulang, ink, dan satu aksen merah bata dengan alasan tertulis.
- R-04 PASS: ikon dibuat sendiri sebagai SVG 20x20 stroke (tas dan tutup), bukan Lucide.
- R-06 PASS: Archivo untuk judul dan Open Sans untuk isi, alasannya di `DESIGN.md`.
- R-07 PASS: tanpa grid, blueprint, atau pola latar.
- R-08 PASS: tidak ada panah dekoratif di tombol.
- R-09 PASS: tidak ada badge pill di atas headline; label stok adalah status fungsional.
- R-10 PASS: `backdrop-filter` tidak dipakai.
- R-12 PASS: tidak ada box-shadow.
- R-13 PASS: tidak ada glow.
- R-14 PASS: kartu memakai satu templat karena fieldnya sama; produk unggulan dibedakan lewat lebar 2 kolom.
- R-19 PASS: transisi 140-160ms, dialog 160-180ms, zoom kartu 420ms, tanpa loop.
- R-22 PASS: tanpa ilustrasi generik; yang tampil adalah foto produk contoh.

### Block 3, Liveliness

- Dials PASS: ENERGY 2, RHYTHM 3, MOTION 1 dinyatakan eksplisit.
- Konsistensi dial PASS: hero split, filter baris, grid asimetris, panduan ukuran, footer, bukan ritme seragam.
- Focal point PASS: judul hero dan foto produk menjadi pusat layar pertama.
- Whitespace PASS: jarak antarbagian memisahkan filter, grid, ukuran, dan footer.
- Satu aksen PASS: merah bata hanya pada tombol tambah ke keranjang dan checkout.
- Motif identitas PASS: garis 1px di atas kartu dan label kategori kecil berulang dengan ritme sama.
- Design Read PASS: dinyatakan di `DESIGN.md` dan bagian ini.

### Block 4, Craftsmanship dan Quality Locks

- C-1 PASS: setiap warna, font, batas radius, dan batas motion punya alasan di `DESIGN.md`.
- C-2 PASS: semua kontrol punya perilaku nyata yang terverifikasi.
- C-3 PASS: bagian ada karena alur pembeli katalog, bukan templat.
- C-4 PASS: dua viewport, keyboard, reduced motion, dan state kosong lolos.
- C-5 PASS: tidak ada testimoni, statistik, atau klaim palsu.
- R-05 PASS: komposisi mengikuti alur katalog, bukan Hero plus tiga kartu generik.
- R-11 PASS: radius 0 sampai 2px konsisten dan disengaja untuk kesan katalog cetak.
- R-15 PASS: CTA spesifik, antara lain "Lihat koleksi", "Lihat detail", "Tambah ke keranjang", "Pesan lewat WhatsApp".
- R-16 PASS: tanpa buzzword AI marketing.
- R-20 PASS: palet putih tulang dan ink, tipografi Archivo, dan bahasa Indonesia lokal memberi karakter tersendiri.
- R-21 PASS: halaman sengaja hanya mode terang; tidak ada dark mode paksa.
- R-29 PASS: dua warna inti, satu aksen, netral pendukung.
- R-30 PASS: tidak meniru visual Linear, Vercel, Stripe, Notion, atau Apple.
- R-31 PASS: alasan tiap keputusan visual besar ada di `DESIGN.md`.

Status Delivery Gate: PASS. Tidak ada item FAIL yang tersisa.

## Batasan jujur

- Verifikasi mencakup frontend dan interaksi di browser, bukan backend, pembayaran, atau pengiriman pesan WA sungguhan.
- Thumbnail `public/images/katalog.webp` dibuat dari screenshot halaman ini pada 1440px.
