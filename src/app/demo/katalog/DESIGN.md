# Lapis - Design Direction

## Intent

Halaman `/demo/katalog` harus terasa seperti katalog pakaian yang siap dipakai, bukan halaman marketing WebCraft. Pengunjung menyaring produk, membuka detail, memilih ukuran dan warna, lalu memesan lewat WhatsApp.

## Approved approach

Satu aplikasi Next.js, satu rute `/demo/katalog`, satu halaman. Semua kode demo di folder ini. Header, footer, dan skip link WebCraft dinetralisir dengan CSS scoped `body:has([data-katalog]:not([style*="display: none"]))`, tanpa mengubah file di luar folder.

## Differentiation dari tiga demo lain

- Prima Properti: charcoal, ivory, kuningan, Bricolage Grotesque, hero foto gelap penuh.
- Ruang Rasa: krem, hijau hutan, tomat, Fraunces, editorial bistro.
- Kendali: off-white, ultramarine, IBM Plex, panel admin.

Lapis tidak memakai satu pun dari itu:

- Kanvas putih tulang `#f4f1ea`, ink `#111110`, satu aksen merah bata `#a33b2a`.
- Archivo untuk judul, Open Sans untuk isi.
- Sudut 0 sampai 2px, garis 1px, tanpa bayangan.
- Grid asimetris: produk unggulan 2 kolom, sisanya 1 kolom.
- Tanpa hero foto gelap, tanpa panel admin, tanpa serif display.

## Goals

- Tidak ada wordmark, badge, strip, warna, atau komponen WebCraft yang tampak di halaman.
- Tampilan lengkap: header, hero, filter, grid produk, detail produk, panduan ukuran, footer.
- Semua kontrol berfungsi: filter kategori, ukuran, warna, harga, pencarian, urutan, dialog detail, galeri, keranjang, checkout WhatsApp, menu mobile.
- Data contoh dinyatakan jelas di dekat konten.

## Non-goals

- Tidak membuat backend, pembayaran, atau akun pengguna.
- Tidak membuat testimoni, statistik, atau klaim palsu.
- Tidak memakai gradient, glassmorphism, glow, emoji, atau ikon dekoratif.
- Tidak mengubah konfigurasi, layout, atau komponen WebCraft di luar folder demo dan tautan kartu portofolio.

## Constraints

- Berada di dalam root layout WebCraft yang memuat ThemeProvider, Header, Footer, dan SkipLink.
- Gambar Unsplash sudah diizinkan di `next.config.ts`.
- Teks UI berbahasa Indonesia dan tidak memakai em dash.
- Nomor WhatsApp hanya `6285926512865`.

## Visual direction

Dial: ENERGY 2 / RHYTHM 3 / MOTION 1.

Reading this as: katalog pakaian untuk pembeli yang membandingkan produk, bahasa visual editorial rapi, dial ENERGY 2 / RHYTHM 3 / MOTION 1.

- Warna inti: putih tulang `#f4f1ea` dan ink `#111110`.
- Aksen tunggal: merah bata `#a33b2a`, hanya untuk tombol tambah ke keranjang dan checkout.
- Netral pendukung: putih `#ffffff`, muted `#6c675e`, garis `#d8d2c6`.
- Tipografi: Archivo untuk judul karena grotesque rapat memberi karakter katalog cetak. Open Sans untuk isi karena keterbacaan tinggi.
- Hero: split asimetris, judul besar di kiri, foto potret di kanan.
- Filter: satu baris lima kontrol (kategori, ukuran, harga, urutan, pencarian) plus chip warna.
- Grid: produk unggulan 2 kolom, sisanya 1 kolom, garis atas sebagai pemisah.
- Detail produk: dialog native dengan galeri, pilihan ukuran, pilihan warna, tombol tambah ke keranjang.
- Panduan ukuran: tabel dua kolom dengan catatan satuan cm.
- Footer: tiga kolom, catatan data contoh di baris bawah.

## Motion direction

- Transisi hover dan fokus 140-160ms.
- Dialog masuk 160-180ms dari 8px di bawah, tanpa bounce.
- Zoom foto kartu 420ms saat hover.
- Tidak ada loop, parallax, pin, atau animasi lebih dari 5 detik.
- `prefers-reduced-motion` mematikan transisi dan animasi.

## Reasons for key decisions

- Putih tulang dan ink dipilih supaya katalog terasa seperti kertas cetak, bukan halaman promosi.
- Merah bata dibatasi pada aksi beli supaya tidak bersaing dengan navigasi.
- Archivo dipilih karena grotesque rapat cocok untuk label dan judul katalog, dan berbeda dari Bricolage, Fraunces, serta IBM Plex.
- Sudut 0 sampai 2px dipilih supaya kartu terasa seperti lembar katalog, bukan kartu aplikasi.
- Grid asimetris dipilih supaya produk unggulan punya bobot visual tanpa badge.
- Keranjang disimpan di state, bukan localStorage, supaya demo tidak meninggalkan data di browser pengunjung.
- Checkout memakai WhatsApp karena demo tidak punya backend pembayaran.

## Builder latitude

Struktur file di dalam folder ini terserah implementer. Yang tidak boleh berubah: batas path, kontrak visual di atas, dan keharusan verifikasi build serta klik-through sebelum penutupan.
