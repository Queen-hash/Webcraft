# Kendali verification and Delivery Gate

Tanggal: 4 Desember 2026. Target: `src/app/demo/saas` di aplikasi WebCraft yang sama, ditambah satu tautan kartu di `src/components/sections/Portfolio.tsx`. Tidak ada commit, push, merge, worktree baru, env var, atau deploy terpisah. Audit browser dijalankan pada dev server yang sudah ada di port 3000; build produksi diverifikasi lewat `npm run build`.

## Bukti source dan build

| Pemeriksaan | Perintah | Hasil |
| --- | --- | --- |
| Lint | `npm run lint` | exit 0 |
| Build | `npm run build` | exit 0, `/demo/saas` berstatus `○ (Static)` |
| Route | output build | `/`, `/_not-found`, `/demo`, `/demo/cafe`, `/demo/property`, `/demo/saas`, `/order` |
| Em dash dan en dash | pencarian `\u2014\u2013` di folder saas | 0 kecocokan |
| Tautan portofolio | DOM `#portfolio` | kartu SaaS menuju `/demo/saas` |

Kontrak source mencakup empat layar terhubung, peran Admin, Manajer, dan Staf yang benar-benar menyembunyikan menu dan aksi, pencarian, filter status transaksi dan pengguna, sortir, dialog detail transaksi, ubah status, undang pengguna, ubah peran, aktifkan atau nonaktifkan akun, ekspor CSV dan laporan, pencarian global, pintasan Ctrl+K, sidebar yang bisa diciutkan, drawer mobile, toggle tema terang dan gelap yang tersimpan, penghitung pengunjung yang bisa dijeda, refresh dengan skeleton, grafik area beranimasi, netralisasi shell WebCraft, serta `prefers-reduced-motion`.

## Matriks browser

Skrip audit mengukur DOM, geometri, dan interaksi pada 1280x900, 768x1024, dan 360x800, ditambah penyapuan 15 lebar (320 sampai 1920) di empat layar dan dua tema. Ambang kontras 4.5:1 untuk teks kecil.

| Area | Hasil | Bukti |
| --- | --- | --- |
| Overflow halaman | 120 dari 120 kombinasi lolos | 15 lebar x 4 layar x 2 tema, `document.scrollWidth <= innerWidth` di setiap kombinasi |
| Overflow tabel | terkendali | `.kd-table-wrap` memakai `overflow-x: auto`; matriks peran discroll di dalam kartu pada 320 sampai 540, halaman tetap selebar viewport |
| Shell WebCraft | tersembunyi | `body > header` dan `body > footer` `display: none` pada semua viewport |
| Sidebar terang | mengikuti tema | latar `rgb(239, 239, 233)`, teks `rgb(44, 45, 38)`, muted `rgb(107, 108, 97)`, garis `#DCDCD2` |
| Sidebar gelap | mengikuti tema | latar `rgb(25, 26, 19)`, teks `rgb(241, 241, 233)`, muted `rgb(159, 160, 149)`, garis `#2B2C23` |
| Kontras sidebar | AA di dua tema | terang: teks 12.05, item aktif 6.78, muted 4.61. Gelap: teks 15.44, item aktif 7.48, muted 6.62 |
| Kontras halaman | 24 dari 24 pasangan AA | terendah 4.61:1, sisanya 5.33 sampai 18.05 |
| Label "Data contoh" | penanda status, bukan tombol | elemen `span`, kursor `auto`, kontras 4.83:1 di terang dan 7.17:1 di gelap |
| Sidebar desktop | bisa diciutkan | 248px menjadi rail 76px, label dan brand teks tersembunyi, ikon tetap 44px, tooltip nama menu tersedia, `aria-expanded` berubah |
| Persistensi rail | berfungsi | rail 76px bertahan setelah reload, tombol yang sama mengembalikan ke 248px |
| Tombol sidebar | tepat | tombol ciut hanya tampil di 1024px ke atas, tombol menu hanya tampil di 1023px ke bawah |
| Drawer mobile | berfungsi | lebar 280px, overlay tampil, Escape menutup, fokus kembali ke pemicu |
| Grafik | area chart halus | 6 segmen kurva untuk 7 hari dan 29 segmen untuk 30 hari, gradient aksen, grid tipis, titik terakhir |
| Animasi grafik | berfungsi | `stroke-dashoffset` bergerak 2000px ke 0px dalam 720ms, area 0 ke 1, diputar ulang saat rentang diganti dan setelah muat ulang |
| Tooltip grafik | berfungsi | hover menampilkan tanggal dan nominal, pointer keluar menghilangkan tooltip |
| Reduced motion | dihormati | animasi grafik, dialog, dan spinner dimatikan; garis dan area langsung tampil penuh |
| Tema terang | lolos | kanvas `rgb(244, 244, 239)`, sidebar abu muda, teks dan muted di atas ambang |
| Tema gelap | lolos | kanvas `rgb(16, 17, 9)`, kelas `dark` aktif, tersimpan setelah reload |
| Peran Admin | penuh | semua menu, ekspor, undang pengguna, ubah peran |
| Peran Manajer | terbatas | menu Peran & izin hilang, tabel Pengguna hanya baca, undang pengguna tidak ada |
| Peran Staf | baca saja | hanya Ringkasan dan Transaksi, aksi ubah status dan ekspor tidak ada, tampilan jatuh ke layar yang diizinkan |
| Pencarian transaksi | berfungsi | kata kunci menyaring baris, keadaan kosong tampil saat tidak ada hasil |
| Filter status transaksi | berfungsi | filter Lunas, Menunggu, Gagal menyaring baris dan menghitung ulang chip |
| Filter status pengguna | berfungsi | Semua 9, Menunggu 2, Aktif 6, Nonaktif 1; pilihan Menunggu menampilkan 2 baris |
| Aksi "Lihat" | berfungsi | dari Ringkasan pindah ke Pengguna, filter Menunggu aktif, 2 baris tampil |
| Aksi "Periksa" | berfungsi | dari Ringkasan pindah ke Pengguna, filter Nonaktif aktif, 1 baris tampil |
| Sortir | berfungsi | urutan berubah dan tombol menandai arah |
| Dialog detail | berfungsi | terbuka, Escape menutup, fokus kembali, ubah status memperbarui baris |
| Ekspor CSV | berfungsi | unduhan `kendali-transaksi-YYYY-MM-DD.csv`, BOM UTF-8, `sep=;`, isi sesuai filter |
| Undang pengguna | berfungsi | validasi email `@contoh.example`, pengguna baru muncul di daftar |
| Ctrl+K | berfungsi | fokus pindah ke pencarian global |
| Refresh | berfungsi | skeleton 650ms, grafik kembali dengan animasi, waktu "Diperbarui" maju, toast tampil |
| Pengunjung langsung | berfungsi | angka naik tiap 8 detik, berhenti saat dijeda, label berubah ke "Dijeda", lanjut kembali ke "Live" |
| Pencarian global | berfungsi | Enter memindahkan ke Transaksi dengan kata kunci terisi |
| Tombol | tidak ada yang inert | 25 tombol tampil di Ringkasan, 36 di Transaksi, 25 di Pengguna, 14 di Peran & izin; semuanya punya nama aksesibel dan kursor pointer; suite interaksi menutup tombol di layar lain |
| Fokus keyboard | terlihat | ring `3px solid` aksen ultramarine pada elemen pertama |
| Konsol | bersih | 0 entri error atau warning; hanya log info React dan HMR dari dev server |

Angka penting: 42 dari 42 pemeriksaan interaksi utama lolos, 120 dari 120 pemeriksaan lebar halaman lolos, dan seluruh pemeriksaan tambahan sidebar, filter, serta grafik lolos.

## Batas yang disengaja

- Data adalah contoh dan diberi label "Data contoh" di topbar, sidebar, deskripsi halaman, dan dialog. Tidak ada angka klien nyata.
- Tidak ada backend, autentikasi, database, pembayaran, atau websocket. Pengunjung dan refresh disimulasikan.
- Tidak ada delta persentase, feed aktivitas, atau klaim yang tidak diturunkan dari deret pendapatan contoh.
- Ekspor memakai CSV UTF-8 dengan BOM dan `sep=;` supaya rapi di Excel, tanpa dependency baru.
- Tidak ada foto, avatar eksternal, testimoni, atau logo fiktif.
- Label "Data contoh" dan blok akun adalah penanda status, bukan tombol; keduanya tidak memiliki affordance hover atau fokus.

## Gate

Lint bersih, build statis berhasil, seluruh interaksi inti dan penyapuan lebar lolos, kontras AA di dua tema, sidebar mengikuti tema dan bisa diciutkan, grafik beranimasi dengan reduced-motion, dan tidak ada perubahan di luar folder demo serta satu tautan portofolio. Demo siap ditinjau. Belum ada commit atau push.
