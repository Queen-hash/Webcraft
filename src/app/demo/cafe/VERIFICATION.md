# Ruang Rasa verification and Delivery Gate

Tanggal: 3 Desember 2026. Target: `src/app/demo/cafe` di aplikasi WebCraft yang sama, ditambah satu tautan kartu di `src/components/sections/Portfolio.tsx`. Tidak ada commit, push, merge, worktree baru, env var, atau deploy terpisah. Audit browser dijalankan pada dev server yang sudah ada di port 3000; build produksi diverifikasi lewat `npm run build`.

## Bukti source dan build

| Pemeriksaan | Perintah | Hasil |
| --- | --- | --- |
| Lint | `npm run lint` | exit 0 |
| Build | `npm run build` | exit 0, `/demo/cafe` berstatus `○ (Static)` |
| Route | output build | `/`, `/_not-found`, `/demo`, `/demo/cafe`, `/demo/property`, `/order` |
| Em dash | pencarian `—` di folder cafe | 0 kecocokan |

Kontrak source mencakup menu tiga kategori, galeri, jam buka, alamat Kemang, peta, nomor WA `6285926512865`, netralisasi shell WebCraft, palet krem/hijau hutan/tomat, reveal Motion 1, tab menu dengan keyboard, form reservasi ke WhatsApp, bar bawah mobile, reduced motion, dan tanpa em dash.

## Matriks browser

Skrip audit mengukur DOM, geometri, dan kontras pada 1440x900, 768x1024, dan 360x800. Ambang kontras 4.5:1 untuk teks kecil.

| Viewport | overflow | kontras minimum | reveal | nav | bar bawah | tap target |
| --- | --- | --- | --- | --- | --- | --- |
| 1440x900 | 1440/1440 | 4.82:1 (tomato), teks isi min 5.22:1 | 38/38 | `flex` | `none` | tidak ada di bawah 24px |
| 768x1024 | 768/768 | 4.82:1 | 38/38 | `none`, tombol menu `flex` | `grid`, tinggi 66px | tidak ada di bawah 24px |
| 360x800 | 360/360 | 4.82:1 | 38/38 | `none`, tombol menu `flex` | `grid`, tinggi 66px | tidak ada di bawah 24px |

Kontras yang diperiksa antara lain hero lead 5.22, demo note 5.22, intro body 5.53, menu desc 7.09, tab nonaktif 7.09, form hint 5.53, delivery body 8.70, footer bottom 5.22, primary button 10.99, dan tomato button 4.82. Semua lolos. Tidak ada console error pada pemuatan bersih (`consoleErrors=[]`).

Satu bug nyata ditemukan dan diperbaiki selama audit: reset `[data-ruang-rasa] button { color: inherit }` mengalahkan `.rr-btn--tomato` pada tombol submit sehingga teks menjadi ink di atas tomat (2.95:1). Reset diubah memakai `:where()` sehingga kelas tombol menang dan kontras menjadi 4.82:1.

## Interaksi

- **Menu mobile**: tertutup `display:none`, `aria-expanded=false`; terbuka `display:flex`, `aria-expanded=true`; Escape menutup kembali.
- **Tab menu**: klik `Kopi & minuman` menampilkan panel berisi `Americano` dan gambar dengan alt `Secangkir kopi di atas meja kayu`. Fokus pada tab lalu ArrowRight memindahkan fokus dan `aria-selected` ke `rr-tab-manis`.
- **Reservasi**: isi nama Dewi, tanggal 2026-12-12, jam 19.00, 4 tamu, lalu submit membuka `https://wa.me/6285926512865` dengan pesan:
  `Halo Ruang Rasa, saya ingin reservasi meja. Nama: Dewi Tanggal: Sabtu, 12 Desember 2026 Jam: 19.00 Jumlah tamu: 4 orang Mohon konfirmasi ketersediaan meja. Terima kasih.`
  Status `Pesan reservasi dibuka di tab baru WhatsApp.` muncul di `role="status"`.
- **Pesan antar**: tautan menuju `wa.me/6285926512865` dengan pesan pesan antar terisi. Total 3 tautan WA berisi pesan dan 1 tautan kontak tanpa pesan.
- **Peta**: iframe dengan judul `Peta lokasi Ruang Rasa di Kemang, Jakarta Selatan`, `loading="lazy"`, sumber Google Maps.
- **Portofolio**: kartu kafe menuju `/demo/cafe`, kartu properti tetap `/demo/property`, lima kartu lain tetap `/demo`.

## Reduced motion

Dengan `prefers-reduced-motion: reduce`: `matches=true`, `revealed=38/38`, `opacity=1`, `transform=none`, `transitionDuration=1e-05s`, `scrollBehavior=auto`.

## Screenshot

Dua screenshot diambil dari build: `cafe-desktop.png` dan `cafe-mobile.png` di direktori kerja sementara. Model dalam sesi ini tidak dapat membuka file gambar, jadi verifikasi visual bergantung pada audit DOM, geometri, dan kontras terukur di atas, bukan inspeksi gambar manual.

## Delivery Gate antislop

Design Read: halaman demo klien kafe untuk calon tamu, bahasa visual editorial hangat, dial ENERGY 2 / RHYTHM 2 / MOTION 1, dinyatakan di `DESIGN.md`.

### Block 1, Hard Gate

- R-02 PASS: tidak ada em dash di `data.ts`, `page.tsx`, `styles.css`, `CafeExperience.tsx`, `DESIGN.md`, atau `VERIFICATION.md`.
- R-03 PASS: overflow 1440/1440, 768/768, 360/360. Tidak ada target sentuh di bawah 24px; tautan nav setinggi 44px.
- R-17 PASS: tidak ada statistik; harga menu adalah data contoh yang diberi label.
- R-18 PASS: tidak ada testimoni, avatar, atau nama tokoh fiktif.
- R-23 PASS: tidak ada logo, avatar, statistik, testimoni, atau struktur nav baru tanpa izin. Foto memakai URL Unsplash yang sudah diizinkan.
- R-24 PASS: kelima tautan nav menuju bagian yang ada; tautan footer juga menuju bagian yang ada.
- R-25 PASS: 0 kegagalan kontras pada seluruh teks yang diperiksa di tiga viewport.
- R-26 PASS: menu mobile, tab, form reservasi, peta, CTA, dan WA semuanya berubah status saat digunakan.
- R-27 PASS untuk state yang berlaku: pesan status reservasi terverifikasi. Loading dan error state tidak dibuat karena data lokal statis tanpa fetch.
- R-28 PASS: tidak ada FAQ.
- R-32 PASS: Tab, ArrowLeft/ArrowRight, Home/End, Enter, dan Escape bekerja pada tab dan menu; fokus terlihat.
- R-33 PASS: tidak ada skrip eksternal yang menulis source atau CSS.
- R-34 PASS: tidak ada mode gelap; halaman konsisten terang di tiga viewport dengan kontras dan fungsi setara.
- R-35 PASS: build dijalankan, semua kontrol diuji, console bersih pada pemuatan bersih.
- R-36 PASS: tidak ada klaim keamanan, kepatuhan, performa, atau pelanggan; data diberi label contoh.
- R-37 PASS: `DESIGN.md` berisi direction dan dial.
- R-38 PASS: menu, harga, alamat, dan foto diberi label contoh di dekat konten.
- R-39 PASS: `cursor: pointer`, native `a`/`button`, hover/active/disabled, nama aksesibel, alt gambar, `lang`, judul unik, landmark, satu `h1`, dan reduced motion dihormati.
- R-40 PASS: hero `priority` dan `fetchPriority="high"`, media `fill` dengan ruang cadangan ber-`aspect-ratio`, iframe punya ukuran, tanpa skrip pihak ketiga yang memblokir render.

### Block 2, Purpose-Gate

- R-01 PASS: tanpa gradient, glow, atau orb; warna berasal dari palet krem, hijau hutan, dan satu aksen tomat dengan alasan tertulis.
- R-04 PASS: tanpa ikon dekoratif.
- R-06 PASS: Fraunces untuk judul dan Open Sans untuk isi, alasannya di `DESIGN.md`.
- R-07 PASS: tanpa grid, blueprint, atau pola latar.
- R-08 PASS: tidak ada panah dekoratif di tombol.
- R-09 PASS: tidak ada badge.
- R-10 PASS: `backdrop-filter` tidak dipakai.
- R-12 PASS: tidak ada box-shadow.
- R-13 PASS: tidak ada glow.
- R-14 PASS: menu memakai satu templat baris karena fieldnya sama; hierarki dari nama, deskripsi, dan harga.
- R-19 PASS: reveal sekali 320-380ms, offset 8-12px, stagger 40ms, tanpa loop atau library animasi baru.
- R-22 PASS: tanpa ilustrasi generik; yang tampil adalah foto kafe contoh.

### Block 3, Liveliness

- Dials PASS: ENERGY 2, RHYTHM 2, MOTION 1 dinyatakan eksplisit.
- Konsistensi dial PASS: hero split, pita fakta, menu hijau, form, galeri, peta, pita antar, footer, bukan ritme seragam.
- Focal point PASS: judul hero dan foto menjadi pusat layar pertama, satu CTA utama.
- Whitespace PASS: jarak antarbagian memisahkan menu, reservasi, galeri, dan lokasi.
- Satu aksen PASS: tomat hanya pada kirim reservasi dan pesan antar.
- Motif identitas PASS: eyebrow kecil berhuruf kapital berulang dengan ritme sama.
- Design Read PASS: dinyatakan di `DESIGN.md` dan bagian ini.

### Block 4, Craftsmanship dan Quality Locks

- C-1 PASS: setiap warna, font, motif, dan batas motion punya alasan di `DESIGN.md`.
- C-2 PASS: semua kontrol punya perilaku nyata yang terverifikasi.
- C-3 PASS: bagian ada karena alur tamu kafe, bukan templat.
- C-4 PASS: tiga viewport, keyboard, reduced motion, dan state reservasi lolos.
- C-5 PASS: tidak ada testimoni, statistik, atau klaim palsu.
- R-05 PASS: komposisi mengikuti alur konten, bukan Hero plus kartu generik atau tiga harga.
- R-11 PASS: radius 3px konsisten dan disengaja untuk kesan editorial cetak.
- R-15 PASS: CTA spesifik, antara lain `Reservasi meja`, `Lihat menu`, `Kirim reservasi via WhatsApp`, `Pesan lewat WhatsApp`.
- R-16 PASS: tanpa buzzword AI marketing.
- R-20 PASS: palet krem dan hijau hutan, tipografi serif, dan bahasa Indonesia lokal memberi karakter tersendiri.
- R-21 PASS: halaman sengaja hanya mode terang; tidak ada dark mode paksa.
- R-29 PASS: dua warna inti, satu aksen, netral pendukung.
- R-30 PASS: tidak meniru visual Linear, Vercel, Stripe, Notion, atau Apple.
- R-31 PASS: alasan tiap keputusan visual besar ada di `DESIGN.md`.

Status Delivery Gate: PASS. Tidak ada item FAIL yang tersisa.

## Batasan jujur

- Verifikasi mencakup frontend dan interaksi di browser, bukan integrasi backend, pengiriman pesan WA sungguhan, atau data kafe nyata.
- Screenshot tersedia tetapi tidak diperiksa secara visual oleh model dalam sesi ini. Bukti visual bersumber dari pengukuran DOM dan kontras.
- Aplikasi tetap satu WebCraft dengan rute `/demo/cafe` di dalamnya.
