# Kendali - Design Direction

## Intent

Halaman `/demo/saas` harus terasa seperti produk panel admin yang siap dipakai, bukan halaman marketing WebCraft. Pengunjung demo melihat ringkasan operasional, mencari dan meninjau transaksi, mengelola pengguna, memahami batas peran, lalu mencoba ekspor data. Semua angka adalah data contoh yang diberi label.

Panel ini sengaja generik. Produk, transaksi, pelanggan, dan pengguna harus masuk akal untuk kafe, klinik, agensi, toko, atau jasa profesional. Tidak ada copy yang mengunci demo ke satu industri.

## Approved approach

Satu aplikasi Next.js, satu rute `/demo/saas`, satu pengalaman aplikasi. Semua kode demo berada di folder ini. Header, footer, dan skip link WebCraft dari root layout dinetralisir dengan CSS scoped `body:has([data-kendali])`, tanpa mengubah file di luar folder. Arah visual yang disetujui adalah "Ink & Signal": kanvas off-white, kartu putih, sidebar yang mengikuti tema, satu aksen ultramarine, tipografi IBM Plex, sudut 8 sampai 12px, tanpa foto dan tanpa bayangan dekoratif.

Dua arah yang disetujui digabung: kepadatan data yang tenang dan tegas, plus mode terang dan gelap yang benar-benar berfungsi.

## Differentiation dari demo properti dan kafe

Demo properti memakai charcoal, ivory, kuningan, Poppins, dan hero foto gelap penuh. Demo kafe memakai krem, hijau hutan, tomat, Fraunces, dan komposisi editorial. Demo SaaS tidak memakai satu pun dari itu:

- Kanvas `#F4F4EF`, permukaan `#FFFFFF`, ink `#16170F`, aksen ultramarine `#2B3FF2`.
- IBM Plex Sans untuk isi dan IBM Plex Mono untuk ID, angka, serta label teknis.
- App shell dengan sidebar adaptif yang bisa diciutkan menjadi rail ikon, topbar sticky, dan area kerja yang padat.
- Tabel, filter, dialog, badge status, dan matriks izin, bukan hero, galeri, atau menu.
- Tanpa foto, tanpa ilustrasi, tanpa serif display.

## Goals

- Terlihat seperti perangkat lunak, bukan template landing page.
- Empat layar yang saling terhubung: Ringkasan, Transaksi, Pengguna, Peran & izin.
- Semua kontrol benar-benar berfungsi: pencarian, filter status, sortir, detail transaksi, ubah status, undang pengguna, ubah peran, aktifkan atau nonaktifkan akun, ekspor CSV, pencarian global, pintasan keyboard, drawer mobile, dan toggle tema.
- Izin peran benar-benar menyembunyikan menu, tombol ekspor, dan aksi perubahan data. Bukan sekadar label.
- Mode terang dan gelap punya kontras setara dan tersimpan setelah reload.
- Responsif dari 320px sampai 1920px tanpa overflow halaman.
- Data contoh dinyatakan jelas di topbar, sidebar, deskripsi halaman, dan dialog.

## Non-goals

- Tidak membuat backend, autentikasi nyata, database, pembayaran, atau websocket.
- Tidak membuat angka real-time sungguhan. Pengunjung dan refresh disimulasikan dan diberi label.
- Tidak menambah library chart, tabel, ikon, atau komponen UI baru.
- Tidak memakai foto stok, avatar eksternal, testimoni, atau logo fiktif.
- Tidak menampilkan delta persentase, feed aktivitas, atau klaim yang tidak diturunkan dari data contoh.
- Tidak mengubah konfigurasi, layout, atau komponen WebCraft di luar folder demo dan satu tautan kartu portofolio.

## Constraints

- Berada di dalam root layout WebCraft yang memuat ThemeProvider, Header, Footer, dan SkipLink.
- CSS diimpor di dalam rute, memakai token `--kd-*`, dan tidak bocor ke halaman lain.
- Teks UI berbahasa Indonesia dan tidak memakai em dash.
- Ekspor memakai CSV UTF-8 dengan BOM dan pemisah titik koma supaya terbuka rapi di Excel, tanpa dependency baru.
- Ikon dibuat sendiri sebagai SVG 20x20 dengan stroke, tanpa library ikon.
- Tidak ada commit, push, merge, atau perubahan file di luar folder target dan satu tautan portofolio.

## Visual direction

Dial: ENERGY 1 / RHYTHM 2 / MOTION 1.

Reading this as: panel kerja untuk operator yang butuh tenang, terstruktur, dan cepat dipindai. Energi rendah, ritme grid jelas, gerak singkat.

- Warna inti terang: kanvas `#F4F4EF`, permukaan `#FFFFFF`, permukaan sekunder `#EFEFE9`, ink `#16170F`, teks `#3A3B33`, muted `#6B6C61`, garis `#E1E1D8`.
- Warna inti gelap: kanvas `#101109`, permukaan `#191A13`, ink `#F3F3EC`, teks `#D6D7CD`, muted `#9FA095`, garis `#2B2C23`.
- Aksen tunggal: ultramarine `#2B3FF2` di mode terang dan `#8C9BFF` di mode gelap. Dipakai untuk aksi utama, tautan, fokus, dan penanda peran aktif.
- Sidebar mengikuti tema: abu muda `#EFEFE9` dengan teks `#2C2D26` dan garis `#DCDCD2` di mode terang, lalu `#191A13` dengan teks `#F1F1E9` dan garis `#2B2C23` di mode gelap. Item aktif tetap memakai aksen. Tidak ada lagi sidebar gelap paksa di mode terang.
- Status memakai tiga keluarga warna yang dibatasi: hijau `#1A6B45`, amber `#8A4B00`, merah `#A3231C`, masing-masing dengan latar lembut. Di mode gelap nilainya diterangkan.
- Tipografi: IBM Plex Sans untuk UI karena netral dan mudah dipindai pada ukuran kecil. IBM Plex Mono untuk ID transaksi, angka besar, dan label teknis agar kolom angka sejajar.
- Sudut: 12px untuk kartu, 8px untuk kontrol, 4px untuk badge dan tag.
- Bayangan hanya dipakai pada dialog dan toast karena keduanya harus terangkat dari halaman. Kartu memakai garis 1px, bukan bayangan.

### Layout

- Sidebar 248px, sticky, dengan brand, dua grup navigasi, dan catatan data contoh. Tombol di topbar menciutkannya menjadi rail ikon 76px dengan tooltip nama menu, dan pilihan itu tersimpan setelah reload. Di bawah 1024px sidebar kembali menjadi drawer penuh.
- Topbar 64px, sticky, berisi breadcrumb, pencarian global, label data contoh, toggle tema, pemilih peran, dan identitas akun.
- Area kerja maksimal 1280px dengan padding responsif.
- Ringkasan memakai grid dua kolom: grafik dan metrik di kiri, daftar tindakan dan pengunjung langsung di kanan.
- Transaksi dan Pengguna memakai kartu filter di atas kartu tabel.
- Peran & izin memakai tiga kartu peran di atas matriks izin.
- Grafik pendapatan memakai area chart SVG dengan kurva halus, gradient aksen, grid tipis, dan tooltip tanggal serta nominal saat hover.
- Di bawah 1024px sidebar menjadi drawer. Di bawah 720px tabel berubah menjadi kartu bertumpuk dengan label baris.

## Role model

| Izin | Admin | Manajer | Staf |
| --- | --- | --- | --- |
| Melihat ringkasan | ya | ya | ya |
| Melihat transaksi | ya | ya | ya |
| Mengubah status transaksi | ya | ya | tidak |
| Mengekspor data | ya | ya | tidak |
| Melihat daftar pengguna | ya | ya | tidak |
| Mengundang dan mengelola pengguna | ya | tidak | tidak |
| Melihat pengaturan peran | ya | tidak | tidak |

Peran aktif mengubah menu, tombol header, aksi tabel, dan isi dialog. Jika peran baru tidak boleh melihat layar saat ini, panel jatuh ke layar pertama yang diizinkan.

## Motion direction

- Transisi hover, fokus, dan tombol 140ms. Lebar sidebar 180ms saat dibuka atau diciutkan.
- Grafik menggambar garis dan memudarkan area dalam 720ms saat pertama tampil, saat rentang 7/30 hari diganti, dan setelah muat ulang.
- Tooltip grafik muncul saat hover atau sentuh dan hilang saat pointer keluar.
- Dialog masuk 160ms dari 8px di bawah, tanpa bounce.
- Drawer mobile 180ms, overlay langsung muncul.
- Refresh memakai skeleton 650ms, lalu grafik kembali dan waktu diperbarui.
- Penghitung pengunjung bergerak setiap 8 detik hanya saat status live, dan bisa dijeda.
- `prefers-reduced-motion` mematikan animasi dialog, putaran ikon muat, dan animasi grafik; garis serta area langsung tampil penuh.
- Tidak ada loop dekoratif, parallax, atau animasi yang menutupi konten.

## Reasons for key decisions

- Off-white dan ink dipilih supaya panel terasa seperti alat kerja, bukan halaman promosi. Ultramarine memberi satu titik sinyal tanpa membuat tabel ramai.
- Sidebar mengikuti tema supaya mode terang terasa utuh, tetapi tetap dibedakan dari kanvas lewat abu muda dan garis tepi. Rail ikon 76px dipilih karena mempertahankan navigasi saat layar sempit tanpa memakan area kerja seperti sidebar penuh.
- IBM Plex Sans dan Plex Mono dipilih karena keduanya satu keluarga, netral, dan angka monospace membantu membandingkan nominal.
- Angka besar pada ringkasan diturunkan dari deret pendapatan contoh, bukan dikarang. Tidak ada delta persentase karena tidak ada pembanding yang jujur.
- Pencarian, filter, dan sortir diletakkan di atas tabel supaya alur kerja operator terlihat sebelum data.
- Detail transaksi memakai dialog native sehingga fokus, Escape, dan backdrop ditangani browser.
- Ekspor CSV dengan BOM dan `sep=;` dipilih karena keterbatasan dependency dan kebutuhan Excel Indonesia.
- Data contoh diberi label berulang karena demo portofolio tidak boleh terlihat seperti data klien nyata.
- Tabel berubah menjadi kartu di mobile karena tujuh kolom tidak mungkin dibaca pada 360px tanpa scroll horizontal yang menyiksa.
- Grafik memakai kurva halus dan gradient tipis supaya tren terbaca sekilas, tanpa library chart baru. Animasi gambar singkat memberi isyarat bahwa data baru masuk, dan dimatikan saat pengguna meminta gerak minimal.

## Builder latitude

Struktur file di dalam folder ini terserah implementer. Yang tidak boleh berubah: batas path, kontrak visual di atas, perilaku izin peran, dan keharusan verifikasi build serta interaksi sebelum penutupan.
