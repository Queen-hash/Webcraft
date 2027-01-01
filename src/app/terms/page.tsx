import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { siteConfig } from "@/lib/site"
import { defaultOgImage, defaultTwitterImages } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Syarat dan Ketentuan",
  description:
    "Lingkup pekerjaan, pembayaran, revisi, waktu pengerjaan, garansi bug, kepemilikan kode, dan pembatalan proyek website WebCraft.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Syarat dan Ketentuan | WebCraft",
    description:
      "Aturan kerja proyek website WebCraft: lingkup, pembayaran, revisi, garansi, dan kepemilikan.",
    url: "/terms",
    type: "article",
    locale: "id_ID",
    siteName: siteConfig.name,
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Syarat dan Ketentuan | WebCraft",
    description:
      "Aturan kerja proyek website WebCraft: lingkup, pembayaran, revisi, garansi, dan kepemilikan.",
    images: defaultTwitterImages,
  },
}

const sections = [
  {
    title: "Ruang lingkup pekerjaan",
    body: (
      <>
        <p>
          Setiap proyek dimulai dari penawaran tertulis yang memuat lingkup
          pekerjaan, harga, estimasi waktu, dan jumlah revisi. Pekerjaan di luar
          penawaran dihitung sebagai lingkup tambahan dan dikerjakan setelah Anda
          menyetujuinya.
        </p>
        <p>
          Contoh di halaman Layanan adalah gambaran umum. Lingkup final selalu
          mengikuti penawaran yang Anda setujui.
        </p>
      </>
    ),
  },
  {
    title: "Harga dan pembayaran",
    body: (
      <>
        <p>
          Harga paket di halaman Layanan berlaku untuk lingkup yang tercantum di
          halaman itu. Harga final bisa berbeda jika lingkup berubah.
        </p>
        <p>
          Pembayaran dibagi dua tahap: uang muka sebelum pengerjaan dan pelunasan
          sebelum peluncuran. Persentase dan tenggat pembayaran tercantum di
          penawaran.
        </p>
        <p>
          Pengerjaan dimulai setelah uang muka diterima dan materi dari Anda
          lengkap.
        </p>
      </>
    ),
  },
  {
    title: "Revisi",
    body: (
      <>
        <p>
          Dua putaran revisi desain per halaman. Revisi teks, warna, atau jarak
          setelah desain disetujui tidak dihitung selama masih dalam lingkup.
        </p>
        <p>
          Perubahan arah desain, halaman baru, atau fitur baru di luar lingkup
          dihitung sebagai pekerjaan tambahan. Kami memberi tahu biaya dan waktu
          tambahannya sebelum dikerjakan.
        </p>
      </>
    ),
  },
  {
    title: "Waktu pengerjaan",
    body: (
      <>
        <p>
          Estimasi waktu dihitung dalam hari kerja, bukan hari kalender, dan
          dimulai setelah uang muka diterima serta materi lengkap.
        </p>
        <p>
          Keterlambatan materi, umpan balik, atau persetujuan dari Anda menggeser
          estimasi. Kami memberi tahu jika jadwal berubah.
        </p>
      </>
    ),
  },
  {
    title: "Kewajiban Anda",
    body: (
      <ul>
        <li>
          Menyediakan materi yang dibutuhkan: teks, logo, foto, data kontak, dan
          akses yang diperlukan.
        </li>
        <li>
          Memastikan materi tersebut milik Anda atau Anda punya izin memakainya.
        </li>
        <li>
          Memberi umpan balik dan persetujuan dalam waktu yang disepakati supaya
          jadwal tidak mundur.
        </li>
      </ul>
    ),
  },
  {
    title: "Garansi bug",
    body: (
      <>
        <p>
          Kami memperbaiki bug pada fitur yang disepakati tanpa biaya selama 30
          hari kalender setelah peluncuran.
        </p>
        <p>
          Garansi tidak mencakup fitur baru, perubahan konten, perubahan desain,
          kesalahan yang timbul dari perubahan yang Anda atau pihak lain lakukan,
          serta gangguan dari hosting, domain, jaringan, atau layanan pihak
          ketiga.
        </p>
        <p>
          Bug adalah kesalahan yang membuat fitur tidak bekerja sesuai lingkup,
          bukan permintaan perubahan.
        </p>
      </>
    ),
  },
  {
    title: "Kepemilikan dan lisensi",
    body: (
      <>
        <p>
          Domain didaftarkan atas nama Anda. Setelah pelunasan, kode sumber yang
          kami tulis untuk proyek Anda diserahkan kepada Anda.
        </p>
        <p>
          Komponen pihak ketiga, termasuk library open source, tetap tunduk pada
          lisensi masing-masing.
        </p>
        <p>
          Kami tidak menampilkan nama, logo, atau pekerjaan Anda sebagai portofolio
          tanpa izin tertulis.
        </p>
      </>
    ),
  },
  {
    title: "Hosting dan domain",
    body: (
      <>
        <p>
          Paket mencakup hosting 1 tahun dan SSL. Domain didaftarkan atas nama
          Anda, dan biaya domain disepakati terpisah di penawaran.
        </p>
        <p>
          Setelah tahun pertama, perpanjangan hosting dan domain menjadi tanggung
          jawab Anda. Kami bisa membantu perpanjangan dengan biaya yang disepakati.
        </p>
      </>
    ),
  },
  {
    title: "Pembatalan dan pengembalian dana",
    body: (
      <>
        <p>
          Jika Anda membatalkan proyek, kami menghitung pekerjaan yang sudah
          selesai dan biaya pihak ketiga yang tidak bisa dikembalikan. Sisa
          pembayaran dikembalikan.
        </p>
        <p>
          Jika kami membatalkan proyek bukan karena pelanggaran dari Anda, kami
          mengembalikan pembayaran untuk pekerjaan yang belum selesai.
        </p>
      </>
    ),
  },
  {
    title: "Batas tanggung jawab",
    body: (
      <>
        <p>
          Kami berusaha menjaga situs tetap berjalan dan aman, tetapi kami tidak
          menjamin situs bebas gangguan dari penyedia pihak ketiga.
        </p>
        <p>
          Tanggung jawab kami atas klaim yang timbul dari proyek ini dibatasi pada
          jumlah biaya jasa yang sudah Anda bayarkan, sejauh diizinkan hukum yang
          berlaku.
        </p>
      </>
    ),
  },
  {
    title: "Kerahasiaan",
    body: (
      <p>
        Kami menjaga informasi non-publik yang Anda berikan dan hanya memakainya
        untuk mengerjakan proyek. Kami tidak membagikan informasi itu ke pihak
        lain tanpa izin, kecuali diwajibkan hukum.
      </p>
    ),
  },
  {
    title: "Layanan pihak ketiga",
    body: (
      <>
        <p>
          Situs Anda bisa memakai layanan pihak ketiga seperti WhatsApp, Google
          Maps, hosting, domain, atau payment gateway. Layanan itu tunduk pada
          syarat dan kebijakan masing-masing.
        </p>
        <p>
          Kami tidak mengendalikan perubahan kebijakan atau gangguan dari layanan
          tersebut.
        </p>
      </>
    ),
  },
  {
    title: "Perubahan syarat",
    body: (
      <p>
        Kami bisa memperbarui syarat ini. Versi yang berlaku untuk proyek Anda
        adalah versi yang tampil saat Anda meminta penawaran, kecuali Anda dan kami
        menyetujui perubahan tertulis.
      </p>
    ),
  },
  {
    title: "Hukum yang berlaku",
    body: <p>Syarat ini tunduk pada hukum Indonesia.</p>,
  },
]

export default function TermsPage() {
  return (
    <div className="bg-muted/30 pb-20 pt-24 sm:pt-28">
      <div className="container">
        <article className="mx-auto max-w-3xl">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke beranda
          </Link>

          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Syarat dan Ketentuan
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Terakhir diperbarui: 13 Desember 2026
          </p>

          <p className="mt-6 text-base leading-relaxed text-foreground">
            Halaman ini menjelaskan aturan kerja sama antara Anda dan WebCraft
            untuk jasa pembuatan website. Dengan mengirim formulir permintaan atau
            menyetujui penawaran, Anda menyetujui syarat ini.
          </p>

          <div className="mt-10 space-y-8">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="font-heading text-xl font-bold tracking-tight text-foreground">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">
                  {section.body}
                </div>
              </section>
            ))}

            <section>
              <h2 className="font-heading text-xl font-bold tracking-tight text-foreground">
                Kontak
              </h2>
              <div className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                <p>WebCraft, {siteConfig.city}, Indonesia</p>
                <p>
                  Email:{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-semibold text-primary underline underline-offset-2"
                  >
                    {siteConfig.email}
                  </a>
                </p>
                <p>
                  WhatsApp:{" "}
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-primary underline underline-offset-2"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                </p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-8">
            <Link
              href="/order"
              className="text-sm font-semibold text-primary underline underline-offset-2"
            >
              Kembali ke formulir permintaan penawaran
            </Link>
            <Link
              href="/privacy"
              className="text-sm font-semibold text-primary underline underline-offset-2"
            >
              Baca Kebijakan Privasi
            </Link>
          </div>
        </article>
      </div>
    </div>
  )
}
