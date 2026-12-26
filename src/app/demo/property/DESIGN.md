# Prima Properti - Design Direction

## Intent

Halaman `/demo/property` harus terasa seperti website klien properti yang siap launch, bukan demo WebCraft. Pengunjung melihat unit contoh, menyaring unit, membuka detail dan galeri, mengecek lokasi, lalu menghubungi penulis lewat WhatsApp.

## Approved approach

Satu aplikasi Next.js, satu rute `/demo/property`, satu halaman dengan bagian yang saling terhubung. Semua perubahan kode hanya di folder ini. Header, footer, dan skip link WebCraft dari root layout dinetralisir dengan CSS scoped `body:has(...)`, tanpa mengubah file di luar folder.

## Approaches

- Motion 1 diperkuat: ditolak karena layar pertama masih terasa statis.
- Motion 2 dipilih: reveal sekali, transisi interaksi, dan stagger ringan. Tidak ada loop atau parallax.
- Motion 3 ditolak: choreography dan parallax terlalu berat untuk alur cari properti.
- Palet teal dan biru ditolak: masih bersentuhan dengan aksen biru WebCraft.
- Palet charcoal, ivory, dan kuningan dipilih: lazim pada website properti premium, terasa residensial, dan jelas berbeda dari slate biru WebCraft.

## Goals

- Tidak ada wordmark, badge, strip, warna, atau komponen WebCraft yang tampak di halaman.
- Tampilan lengkap dan profesional: hero foto penuh, filter, listing, detail, galeri, peta, tentang, kontak, footer.
- Hero terasa hidup lewat motion sekali masuk dan susunan yang jelas, bukan animasi berulang.
- Tombol tema memakai ikon matahari dan bulan tanpa teks terlihat, dengan nama aksesibel tetap lengkap.
- Semua kontrol benar-benar berfungsi: filter, reset, detail, galeri, peta, tema, menu mobile, WhatsApp.
- Data unit dinyatakan sebagai contoh secara jelas, bukan disamarkan sebagai data nyata.

## Non-goals

- Tidak membuat aplikasi kedua, port `3001`, env var, atau deploy terpisah.
- Tidak membuat rute baru di luar folder ini.
- Tidak membuat form, testimoni, statistik, badge palsu, atau CTA palsu.
- Tidak mengubah konfigurasi, layout, atau komponen WebCraft.
- Tidak memakai gradient, glassmorphism, glow, emoji, ikon dekoratif, atau animasi berulang.

## Constraints

- Berada di dalam root layout WebCraft yang memuat font Poppins dan Open Sans, ThemeProvider, Header, Footer, dan SkipLink.
- Gambar Unsplash sudah diizinkan di `next.config.ts`, jadi tidak perlu mengubah config.
- Teks UI berbahasa Indonesia dan tidak memakai em dash.
- Nomor WhatsApp hanya `6285926512865`, pesan diawali `Halo WebCraft` dan menyebut demo Prima Properti.
- Tidak ada commit, push, merge, atau perubahan file di luar folder target.

## Visual direction

Dial: ENERGY 2 / RHYTHM 2 / MOTION 2.

Reading this as: halaman demo klien properti untuk calon pembeli, dengan bahasa visual residensial hangat, dial ENERGY 2 / RHYTHM 2 / MOTION 2.

- Warna inti: charcoal hangat `#1C1917` dan ivory hangat `#F7F3EC`.
- Aksen tunggal: kuningan `#A16207` di mode terang dan `#E3BE72` di mode gelap. Aksen dipakai hanya untuk CTA utama, fokus, dan state aktif.
- Netral pendukung: putih, abu hangat, dan charcoal pekat. Tidak memakai slate `#0f172a` atau biru `#0369a1` dari WebCraft.
- Tipografi: Poppins untuk judul karena root layout sudah menyiapkannya dan memberi kesan properti yang tegas. Open Sans untuk isi karena keterbacaan tinggi pada teks panjang.
- Hero: foto penuh, overlay solid charcoal dengan opacity tinggi, judul dan subjudul putih di atas foto, satu CTA utama, dan catatan singkat bahwa data adalah contoh.
- Komposisi lainnya: filter horizontal, kartu listing, panel peta, lalu bagian tentang dan kontak yang lebih tenang.
- Satu foto hero menjadi fokus utama, dimuat dari HTML dengan prioritas tinggi, bukan lazy.

## Motion direction

- Reveal sekali saat elemen masuk viewport, 300-400ms, offset 8-16px, stagger maksimal 40ms.
- Transisi pendek dipakai untuk hover, focus, active, filter, galeri, dialog, dan menu.
- Tidak ada loop, parallax, pin, bounce, floating, atau animasi lebih dari 5 detik.
- `prefers-reduced-motion` langsung menampilkan keadaan akhir tanpa gerak.
- Konten tetap ada di HTML saat JavaScript tidak tersedia.

## Reasons for key decisions

- Charcoal dan ivory dipilih supaya identitas properti terasa hangat dan tidak meniru palet slate biru WebCraft.
- Kuningan dipakai sekadar penunjuk aksi dan status, bukan pewarnaan menyeluruh.
- Overlay hero memakai warna solid, bukan gradient, supaya teks putih tetap terbaca di atas foto.
- Ikon matahari dan bulan dipilih karena keduanya adalah pasangan alami untuk siang dan malam, jadi tidak perlu ikon generik lain.
- Navigasi memakai anchor ke bagian yang benar-benar ada, bukan tautan mati.
- Dialog detail memakai pola native yang bisa ditutup dengan Escape dan mengembalikan fokus ke tombol pembuka.
- Kartu listing memakai satu templat karena semua unit punya field yang sama. Hierarki muncul dari foto, harga, dan status filter, bukan dari ikon berbeda di tiap kartu.
- Kicker beraksen kuningan diulang di beberapa bagian sebagai motif kecil yang mengikat identitas, bukan sebagai badge status.

## Builder latitude

Struktur file di dalam folder ini terserah implementer. Yang tidak boleh berubah: batas path, kontrak visual di atas, dan keharusan verifikasi build serta klik-through sebelum penutupan.
