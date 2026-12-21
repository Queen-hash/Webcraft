# Prima Properti verification and Delivery Gate

Tanggal: 30 November 2026. Target: `src/app/demo/property` di aplikasi WebCraft yang sama. Tidak ada commit, push, merge, worktree baru, port baru, env var, atau deploy terpisah. Server produksi untuk audit memakai port 3200 agar tidak bentrok dengan proses lain di mesin ini, bukan aplikasi kedua.

## Bukti source dan build

| Pemeriksaan | Perintah | Hasil |
| --- | --- | --- |
| Kontrak source | `node src/app/demo/property/verify-property-demo.mjs` | `PASS: data contoh, shell, palet, Motion 2, hero, ikon tema, dan aksesibilitas` |
| Lint | `npm run lint` | exit 0 |
| Build | `npm run build` | exit 0, `/demo/property` berstatus `○ (Static)` |
| Route | output build | `/`, `/_not-found`, `/demo`, `/demo/property`, `/order` |

Kontrak source mencakup enam unit contoh, empat opsi lokasi, empat opsi harga, nomor WA `6285926512865`, pesan `Halo Prima Properti`, netralisasi shell WebCraft, palet charcoal/ivory/kuningan, larangan slate biru WebCraft, reveal Motion 2, overlay hero solid, `<noscript>`, SVG tema ber-`aria-label`, target sentuh 44px, empty state, reduced motion, dan tanpa em dash di teks UI.

## Matriks browser, build produksi final

Skrip: `pp-matrix.js` pada server produksi. Ambang kontras memakai 4.5:1 untuk teks kecil dan 3:1 untuk teks besar 24px atau 19px tebal.

| Kombinasi | overflow | kontras | hero | reveal | tema | WA | tap < 44px |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1440x900 light | 1440/1440 | 95 diperiksa, min 4.73:1, 0 gagal | min 4.69:1, 0 gagal | 11/11 | aria `Aktifkan mode gelap`, teks `""`, 1 SVG, 44x44 | 0 buruk | 0 |
| 1440x900 dark | 1440/1440 | 95 diperiksa, min 8.58:1, 0 gagal | min 4.69:1, 0 gagal | 11/11 | aria `Aktifkan mode terang`, teks `""`, 1 SVG, 44x44 | 0 buruk | 0 |
| 390x844 light | 390/390 | 90 diperiksa, min 4.73:1, 0 gagal | min 4.69:1, 0 gagal | 11/11 | aria `Aktifkan mode gelap`, teks `""`, 1 SVG, 44x44 | 0 buruk | 0 |
| 390x844 dark | 390/390 | 90 diperiksa, min 8.58:1, 0 gagal | min 4.69:1, 0 gagal | 11/11 | aria `Aktifkan mode terang`, teks `""`, 1 SVG, 44x44 | 0 buruk | 0 |

`consoleMessages=0` pada matriks final. Audit terpisah pada sesi bersih juga mencatat `messages=0`. Satu sesi browser yang dipakai berulang kali pernah menampilkan satu warning preload gambar hero; warning itu tidak muncul pada pemuatan bersih dan tidak menggagalkan fungsi.

## Reduced motion

`pp-reduced.js` dengan `prefers-reduced-motion: reduce`:

- `matches=true`
- `revealed=11/11`
- `opacity=1`, `transform=none`
- `transition=1e-05s`
- `scrollBehavior=auto`
- dialog: `backdropAnimation=1e-05s`, `panelAnimation=1e-05s`, `panelVisible=1`

## Click-through desktop 1440x900

`pp-desktop.js`:

- Nav: Beranda `#beranda`, Properti `#properti`, Lokasi `#lokasi`, Tentang `#tentang`, Kontak `#kontak`, semua target ada.
- Brand menuju `#beranda`, CTA hero menuju `#properti`.
- Filter Bandung menghasilkan 2 kartu dan peta berubah ke `Rumah Dago Bandung`. Filter Bandung plus harga di bawah Rp 1 M menghasilkan 1 kartu dan peta `Apartemen Pasteur`.
- Empty state: 0 kartu, teks `Tidak ada unit yang cocok`, peta `Tidak ada unit yang cocok dengan filter saat ini.`, 0 iframe. Reset memulihkan 6 kartu.
- Detail: dialog terbuka, judul sesuai kartu, fokus awal `Tutup`, WA di dalam dialog compliant.
- Galeri: `1 / 3` ke `2 / 3`, kembali `1 / 3`, thumbnail `3 / 3`, status aktif `pressed=true`.
- Escape menutup dialog, fokus kembali ke `Lihat detail`.
- Peta: klik kartu mengubah judul peta dan menggulir ke panel.
- Tema: dark menampilkan ikon matahari dan kartu menjadi gelap, light menampilkan ikon bulan dan kartu menjadi terang.

## Click-through mobile 390x844

`pp-mobile.js`:

- `overflow=390/390`, shell WebCraft tersembunyi, tombol menu dan tema `flex h=44`.
- Menu tertutup `none expanded=false`, terbuka `flex expanded=true`, Escape menutup, klik Kontak menutup menu dan menjawab `#kontak`, overflow tetap `390/390`.
- Tema dark dan light berubah tanpa overflow.
- Dialog terbuka `390/390`, fokus `Tutup`, galeri ke `2 / 3`, Escape menutup, fokus kembali ke `Lihat detail`.
- Keyboard: fokus pertama `Lihat di peta` dengan outline `3px solid`, Shift+Tab ke `Lihat detail`.

## Screenshot

Empat screenshot diambil dari build final: `pp-desktop-light.png`, `pp-desktop-dark.png`, `pp-mobile-light.png`, `pp-mobile-dark.png` di direktori kerja sementara. Model dalam sesi ini tidak dapat membuka file gambar, jadi verifikasi visual bergantung pada audit DOM, geometri, dan kontras terukur di atas, bukan inspeksi gambar manual.

## Delivery Gate antislop

Mode DURING dialami sejak awal pengerjaan. Design Read: halaman demo klien properti untuk calon pembeli, bahasa visual residensial hangat, dial ENERGY 2 / RHYTHM 2 / MOTION 2, dinyatakan di `DESIGN.md`.

### Block 1, Hard Gate

- R-02 PASS: em dash tidak ada di `data.ts`, `page.tsx`, `styles.css`, `PropertyExperience.tsx`, dan audit `emDashVisible=false`.
- R-03 PASS: overflow `390/390` di light dan dark, tap target `tapSmall=0` di keempat kombinasi, menu mobile 44px.
- R-17 PASS: tidak ada statistik; angka yang tampak adalah field unit contoh yang diberi label jelas di hero, filter, listing, peta, dan bagian tentang.
- R-18 PASS: tidak ada testimoni, avatar, atau nama tokoh fiktif.
- R-23 PASS: tidak ada logo, avatar, statistik, testimoni, atau struktur nav baru yang dibuat tanpa izin. Foto memakai URL Unsplash yang sudah dipakai demo dan sudah diizinkan `next.config.ts`.
- R-24 PASS: kelima tautan nav menuju bagian yang ada, diverifikasi satu per satu di desktop dan mobile.
- R-25 PASS: 0 kegagalan kontras pada 95 teks desktop dan 90 teks mobile, termasuk simulasi latar foto putih di hero.
- R-26 PASS: filter, reset, detail, galeri, peta, tema, menu, CTA, dan WA semuanya berubah status saat diklik; tidak ada kontrol mati.
- R-27 PASS untuk state yang berlaku: empty state terverifikasi. Loading dan error state tidak dibuat karena data bersifat lokal statis dan tidak ada fetch yang bisa gagal atau menunggu.
- R-28 PASS: tidak ada bagian FAQ.
- R-32 PASS: Tab, Shift+Tab, Enter, dan Escape bekerja; fokus awal dialog `Tutup`, fokus kembali ke pembuka, outline `3px solid`.
- R-33 PASS: tidak ada skrip eksternal yang menulis source atau CSS. Fitur dibuat langsung di file demo.
- R-34 PASS: light dan dark lolos di dua viewport dengan kontras, layout, font, dan fungsi yang setara.
- R-35 PASS: build dijalankan, semua kontrol diklik satu per satu secara desktop dan mobile, dan console bersih pada pemuatan bersih.
- R-36 PASS: tidak ada klaim keamanan, kepatuhan, performa, atau pelanggan; data diberi label contoh.
- R-37 PASS: `DESIGN.md` berisi direction dan dial sebelum implementasi; tidak ada draft tanpa arah.
- R-38 PASS: semua unit, harga, foto, dan titik peta diberi label contoh di dekat konten.
- R-39 PASS: `cursor: pointer`, native `a`/`button`, hover/active/disabled, nama aksesibel, `aria-hidden` pada SVG, alt gambar, `lang`, judul unik, landmark, satu `h1`, zoom tidak diblokir, dan reduced motion dihormati.
- R-40 PASS: hero `priority` dan `fetchPriority="high"`, tidak lazy; media memakai `fill` dengan ruang cadangan ber-`aspect-ratio`; iframe punya width dan height; tidak ada skrip pihak ketiga yang memblokir render; tidak ada angka performa yang diklaim tanpa pengukuran.

### Block 2, Purpose-Gate

- R-01 PASS: tanpa gradient, glow, atau orb; warna berasal dari palet charcoal, ivory, dan satu aksen kuningan yang alasannya ditulis di `DESIGN.md`.
- R-04 PASS: hanya ikon matahari, bulan, dan navigasi galeri yang relevan dengan aksinya.
- R-06 PASS: Poppins untuk judul dan Open Sans untuk isi, keduanya sudah disiapkan root layout dan alasannya ditulis di `DESIGN.md`.
- R-07 PASS: tanpa grid, blueprint, atau pola latar.
- R-08 PASS: tidak ada panah dekoratif di tombol.
- R-09 PASS: tidak ada badge; kicker memakai teks aksen kecil dan bukan capsule status.
- R-10 PASS: `backdrop-filter` tidak dipakai sama sekali.
- R-12 PASS: tidak ada box-shadow, jadi tidak ada efek mengambang.
- R-13 PASS: tidak ada glow.
- R-14 PASS: kartu listing memakai satu templat karena fieldnya sama; hierarki berasal dari foto, harga, dan filter, alasan ditulis di `DESIGN.md`.
- R-19 PASS: reveal sekali 300-400ms, offset 12px, stagger maksimal 160ms dengan inkremen 40ms, transisi dialog dan galeri, tanpa loop, parallax, atau library animasi baru. Sesuai MOTION 2.
- R-22 PASS: tanpa ilustrasi generik; yang tampil adalah foto properti contoh.

### Block 3, Liveliness

- Dials PASS: ENERGY 2, RHYTHM 2, MOTION 2 dinyatakan eksplisit.
- Konsistensi dial PASS: hero foto penuh diikuti filter, listing, peta, lalu bagian tentang dan kontak yang lebih tenang, bukan ritme seragam di semua bagian.
- Focal point PASS: foto hero dan judulnya menjadi pusat perhatian di layar pertama, satu CTA utama.
- Whitespace PASS: jarak antarbagian memisahkan hero, pencarian, peta, dan kontak secara sengaja.
- Satu aksen PASS: kuningan hanya dipakai pada CTA utama, kicker, fokus, dan state aktif.
- Motif identitas PASS: kicker kecil beraksen kuningan diulang di beberapa bagian dengan ritme tipografi yang sama.
- Design Read PASS: dinyatakan di `DESIGN.md` dan di bagian ini.

### Block 4, Craftsmanship dan Quality Locks

- C-1 PASS: setiap warna, font, overlay, motif, dan batas motion memiliki alasan tertulis di `DESIGN.md` atau `MOTION2-LEDGER.md`.
- C-2 PASS: semua kontrol memiliki perilaku nyata yang terverifikasi lewat click-through.
- C-3 PASS: bagian ada karena alur cari unit, bukan karena templat.
- C-4 PASS: light, dark, desktop, mobile, keyboard, reduced motion, dan empty state lolos.
- C-5 PASS: tidak ada testimoni, statistik, atau klaim palsu.
- R-05 PASS: komposisi mengikuti alur konten, bukan templat Hero plus kartu generik, tiga langkah, bento, terminal palsu, tiga harga, atau footer empat kolom.
- R-11 PASS: radius bervariasi 6px sampai 18px sesuai hierarki, tidak semua elemen pil.
- R-15 PASS: CTA spesifik, antara lain `Lihat contoh unit`, `Lihat detail`, `Tanya via WhatsApp`, dan `Tutup`.
- R-16 PASS: tanpa buzzword AI marketing.
- R-20 PASS: palet hangat, hero foto penuh, motif kicker, dan bahasa Indonesia lokal memberi karakter tersendiri.
- R-21 PASS: toggle dibuat dan kedua mode berfungsi, bukan dark mode paksa.
- R-29 PASS: dua warna inti, satu aksen, netral pendukung, dan tidak ada palet lima warna.
- R-30 PASS: tidak meniru visual Linear, Vercel, Stripe, Notion, atau Apple.
- R-31 PASS: alasan satu baris tersedia untuk tiap keputusan visual besar di `DESIGN.md`.

Status Delivery Gate: PASS. Tidak ada item FAIL yang tersisa.

## Batasan jujur

- Verifikasi ini mencakup frontend dan interaksi di browser produksi, bukan integrasi backend, pengiriman pesan WA sungguhan, atau data properti nyata.
- Screenshot tersedia tetapi tidak diperiksa secara visual oleh model dalam sesi ini. Bukti visual bersumber dari pengukuran DOM dan kontras.
- Port 3200 hanya dipakai untuk menjalankan build produksi selama audit. Aplikasi tetap satu WebCraft dan rute `/demo/property` di dalamnya.
