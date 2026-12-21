# Ruang Rasa - Design Direction

## Intent

Halaman `/demo/cafe` harus terasa seperti website klien kafe dan restoran yang siap launch, bukan demo WebCraft. Pengunjung melihat menu, memahami suasana, mengatur reservasi meja, membuka lokasi, lalu memesan antar lewat WhatsApp. Satu halaman dengan bagian yang saling terhubung.

## Approved approach

Satu aplikasi Next.js, satu rute `/demo/cafe`, satu halaman. Semua kode hanya di folder ini. Header, footer, dan skip link WebCraft dari root layout dinetralisir dengan CSS scoped `body:has(...)`, tanpa mengubah file di luar folder. Arah visual disetujui sebagai editorial bistro: krem, hijau hutan, aksen tomat, tipografi serif untuk judul.

Halaman ini sengaja hanya mode terang. Tidak ada toggle tema, berbeda dari demo properti yang punya mode gelap.

## Differentiation dari demo properti

Demo properti memakai charcoal `#1C1917`, ivory `#F7F3EC`, aksen kuningan `#A16207`/`#E3BE72`, Poppins, hero foto gelap penuh, grid kartu dengan filter dan dialog. Demo kafe tidak memakai satu pun dari itu:

- Palet krem `#FBF6EA` dan hijau hutan `#22382B` dengan aksen tomat `#C4472F`.
- Tipografi Fraunces (serif display) untuk judul dan Open Sans untuk isi.
- Hero split asimetris dengan kartu jam buka mengambang, bukan foto gelap penuh.
- Menu tipografis dengan tab dan titik harga, bukan grid kartu.
- Tanpa filter, dialog, atau toggle tema.

## Goals

- Tidak ada wordmark, badge, strip, warna, atau komponen WebCraft yang tampak di halaman.
- Tampilan lengkap dan profesional: header, hero, cerita dapur, menu, reservasi, galeri, lokasi dengan peta, pesan antar, footer.
- Konversi jelas: reservasi meja dan pesan antar keduanya membuka WhatsApp dengan pesan terisi.
- Semua kontrol benar-benar berfungsi: menu mobile, tab menu dengan keyboard, form reservasi, tautan peta, tautan WhatsApp.
- Data menu, harga, alamat, dan foto dinyatakan sebagai contoh secara jelas.

## Non-goals

- Tidak membuat aplikasi kedua, port baru, env var, atau deploy terpisah.
- Tidak membuat rute baru di luar folder ini.
- Tidak membuat form pembayaran, testimoni, statistik, atau badge palsu.
- Tidak mengubah konfigurasi, layout, atau komponen WebCraft di luar folder demo dan satu tautan kartu portofolio.
- Tidak memakai gradient, glassmorphism, glow, emoji, ikon dekoratif, atau animasi berulang.

## Constraints

- Berada di dalam root layout WebCraft yang memuat ThemeProvider, Header, Footer, dan SkipLink.
- Gambar Unsplash sudah diizinkan di `next.config.ts`.
- Teks UI berbahasa Indonesia dan tidak memakai em dash.
- Nomor WhatsApp hanya `6285926512865`.
- Tidak ada commit, push, merge, atau perubahan file di luar folder target dan satu tautan portofolio.

## Visual direction

Dial: ENERGY 2 / RHYTHM 2 / MOTION 1.

Reading this as: halaman demo klien kafe untuk calon tamu, bahasa visual editorial hangat, dial ENERGY 2 / RHYTHM 2 / MOTION 1.

- Warna inti: krem hangat `#FBF6EA` dan hijau hutan `#22382B`, dengan hutan pekat `#17281E` untuk pita pesan antar.
- Aksen tunggal: tomat `#C4472F`, hanya untuk momen konversi (kirim reservasi, pesan antar). Tombol header dan hero memakai hijau hutan agar aksen tetap bermakna.
- Netral pendukung: warm white `#FFFDF8`, ink `#2A2A25`, muted `#6C675C`, garis `#E0D7C6`.
- Tipografi: Fraunces untuk judul memberi karakter editorial bistro. Open Sans untuk isi karena keterbacaan tinggi pada teks panjang.
- Hero: split asimetris, teks di kiri, foto potret di kanan, kartu jam buka mengambang di tepi bawah foto.
- Menu: pita hijau hutan penuh dengan daftar bertitik harga dan tab kategori.
- Komposisi lainnya: pita fakta, kartu form reservasi, galeri foto offset, peta lokasi, pita hijau pekat untuk pesan antar, footer tiga kolom.

## Motion direction

- Reveal sekali saat elemen masuk viewport, 320-380ms, offset 8-12px, stagger 40ms.
- Transisi pendek untuk hover, focus, active, tab menu, dan pergantian gambar kategori.
- Tidak ada loop, parallax, pin, bounce, floating, atau animasi lebih dari 5 detik.
- `prefers-reduced-motion` langsung menampilkan keadaan akhir tanpa gerak.
- Konten tetap ada di HTML saat JavaScript tidak tersedia.

## Reasons for key decisions

- Krem dan hijau hutan dipilih supaya identitas kafe terasa hangat dan editorial, jelas berbeda dari charcoal dan kuningan demo properti.
- Tomat dibatasi pada momen konversi supaya dua CTA tidak bersaing dengan navigasi.
- Fraunces dipilih karena serif berkarakter cocok untuk bistro, bukan sans-serif generik.
- Hero split dipilih agar jam buka dan CTA terlihat tanpa menggulir, sekaligus menjauh dari hero foto gelap demo properti.
- Menu memakai tab karena kategori sedikit dan isinya panjang; tab menjaga halaman tetap ringkas tanpa grid kartu.
- Form reservasi membuka WhatsApp dengan pesan terisi agar demo tidak berpura-pura punya backend.
- Peta memakai iframe Google Maps dengan koordinat Kemang dan tautan keluar ke Google Maps.
- Bar bawah tetap di mobile menghadirkan dua aksi utama tanpa menutupi konten karena halaman diberi padding bawah.

## Builder latitude

Struktur file di dalam folder ini terserah implementer. Yang tidak boleh berubah: batas path, kontrak visual di atas, dan keharusan verifikasi build serta klik-through sebelum penutupan.
