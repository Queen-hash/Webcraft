# WebCraft

Situs pemasaran jasa pembuatan website WebCraft, lengkap dengan empat demo interaktif (Prima Properti, Ruang Rasa, Kendali, dan Lapis), formulir pemesanan, serta halaman syarat dan kebijakan privasi.

## Menjalankan secara lokal

Prasyarat: Node.js 20.9 atau lebih baru dan npm.

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Script yang tersedia:

| Script | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan Next.js |
| `npm run build` | Membuat build produksi |
| `npm run start` | Menjalankan hasil build produksi |
| `npm run lint` | Menjalankan ESLint |
| `npm run test:e2e` | Menjalankan seluruh tes Playwright di port 3100 |
| `npm run brand:assets` | Membuat ulang turunan logo dari master di `scripts/brand-source/` |

Untuk pertama kali menjalankan tes end-to-end, pasang browser Playwright:

```bash
npx playwright install chromium
```

## Struktur halaman

- `/` - beranda: hero, tentang, layanan, proses, portofolio demo, komitmen, dan FAQ
- `/demo` - etalase empat demo dengan thumbnail, ringkasan fitur, dan CTA pemesanan
- `/demo/property`, `/demo/cafe`, `/demo/saas`, `/demo/katalog` - demo interaktif, masing-masing memiliki bar keluar menuju `/demo` dan formulir pemesanan
- `/order` - formulir pemesanan yang mengirim lead ke API `/api/orders`
- `/terms` dan `/privacy` - syarat dan ketentuan serta kebijakan privasi
- `sitemap.xml` dan `robots.txt` dibuat dari metadata route di `src/app`

Halaman `/prelaunch` dan API waitlist sudah dihapus. Jangan menambahkan kembali tautan ke keduanya.

## Konfigurasi lingkungan

Salin nilai berikut ke `.env.local` (pengembangan) atau isi di dashboard hosting (produksi). Semua bersifat opsional; situs tetap berjalan tanpa variabel apa pun.

```bash
# Origin publik situs, tanpa garis miring di akhir. Default: https://webcraft.id
NEXT_PUBLIC_SITE_URL=

# Token verifikasi Google Search Console (meta tag google-site-verification)
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=

# URL webhook tujuan untuk lead formulir pemesanan (POST JSON)
LEADS_WEBHOOK_URL=

# Jika diisi, dikirim sebagai header Authorization: Bearer <secret>
LEADS_WEBHOOK_SECRET=

# Direktori penyimpanan cadangan JSONL. Default lokal: .data
LEADS_DATA_DIR=

# Domain Plausible untuk mengaktifkan analitik tanpa cookie, contoh: webcraft.id
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=
```

Jangan menaruh URL webhook, secret, token verifikasi, atau ID analitik sungguhan di dalam repositori. Isi nilainya hanya lewat environment hosting.

### Lead, webhook, email, dan CRM

`POST /api/orders` memvalidasi payload, menerapkan honeypot, dan membatasi percobaan per klien. Lead yang valid berisi `id`, `createdAt`, `source`, `serviceId`, `name`, `email`, `phone`, `company`, `description`, `timeline`, dan `consent`.

Urutan penyimpanan:

1. Jika `LEADS_WEBHOOK_URL` diisi, lead dikirim sebagai `POST` JSON dengan timeout 5 detik. Respons 2xx dianggap berhasil.
2. Jika webhook tidak tersedia atau gagal, lead ditulis ke `LEADS_DATA_DIR/leads.jsonl` (default `.data/leads.jsonl`).
3. Di lingkungan serverless (Vercel, Lambda, Netlify, Cloudflare Pages), penyimpanan file hanya dipakai bila `LEADS_DATA_DIR` diisi dan benar-benar persisten. Tanpa webhook dan tanpa disk persisten, API mengembalikan 503 agar lead tidak hilang diam-diam.

Untuk notifikasi email atau pencatatan CRM, hubungkan `LEADS_WEBHOOK_URL` ke inbound webhook layanan otomasi atau CRM yang Anda pakai. Kontrak datanya adalah JSON lead di atas. Jika layanan tujuan memerlukan autentikasi, isi `LEADS_WEBHOOK_SECRET` dan verifikasi header `Authorization` di sisi penerima. Tidak ada provider email atau CRM yang di-hardcode dan tidak ada kredensial yang disimpan di kode.

`GET /api/orders` ditolak dengan 405. Log server hanya memuat ID lead, layanan, status, dan kanal penyimpanan, bukan nama, email, atau nomor telepon.

### Analitik

Skrip [Plausible](https://plausible.io) hanya dimuat bila `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` diisi. Plausible dipakai dalam mode tanpa cookie. Tidak ada skrip iklan atau cookie pelacak yang dipasang oleh situs ini. Pilihan tema terang/gelap disimpan di `localStorage` browser dan tidak dikirim ke server.

## Deploy

1. Hubungkan repositori ke penyedia hosting Node.js atau platform serverless yang mendukung Next.js 16.
2. Isi variabel lingkungan di atas. Minimal isi `NEXT_PUBLIC_SITE_URL` dan `LEADS_WEBHOOK_URL` untuk produksi.
3. Jalankan `npm run build`, lalu `npm run start -p 3000` di server Node.js, atau gunakan build otomatis platform.
4. Pastikan situs dilayani lewat HTTPS dan domain final sesuai `NEXT_PUBLIC_SITE_URL` agar canonical, sitemap, metadata Open Graph, dan data terstruktur menunjuk ke alamat yang benar.
5. Uji kirim formulir di produksi dan pastikan lead masuk ke webhook atau CRM tujuan.

Deploy Netlify saat ini memakai `NEXT_PUBLIC_SITE_URL=https://webcrafting-id.netlify.app` dari `netlify.toml`. Jika domain kustom dipakai, ganti nilai tersebut ke domain final lalu deploy ulang.

Pembatasan laju `/api/orders` bersifat in-memory per instance server. Untuk trafik produksi multi-instance, tambahkan rate limit bersama di depan aplikasi (API gateway, WAF, atau Upstash/Redis) bila diperlukan.

## Aset dan merek

- Thumbnail demo dan portofolio disajikan sebagai WebP di `public/images/` melalui `next/image`.
- Master logo berada di `scripts/brand-source/`. Jalankan `npm run brand:assets` bila logo diubah untuk membuat ulang favicon dan turunan logo lainnya.
- Gambar sosial default dibuat oleh `src/app/opengraph-image.tsx`.

## Pengujian

```bash
npm run lint
npm run build
npm run test:e2e
```

Playwright menjalankan server pengembangan di port 3100 secara lokal dan memakai build produksi di CI (`CI=true`). Data lead selama tes diarahkan ke `.data/test`. Tes mencakup alur formulir, API lead, carousel portofolio, logo, metadata sosial, privasi, serta perilaku demo dan aksesibilitas.
