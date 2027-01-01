import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { siteConfig } from "@/lib/site"
import { defaultOgImage, defaultTwitterImages } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Data apa yang WebCraft kumpulkan dari formulir permintaan penawaran, untuk apa data itu dipakai, berapa lama disimpan, dan cara meminta penghapusan.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Kebijakan Privasi | WebCraft",
    description:
      "Data apa yang WebCraft kumpulkan dari formulir permintaan penawaran dan cara Anda mengendalikannya.",
    url: "/privacy",
    type: "article",
    locale: "id_ID",
    siteName: siteConfig.name,
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kebijakan Privasi | WebCraft",
    description:
      "Data apa yang WebCraft kumpulkan dari formulir permintaan penawaran dan cara Anda mengendalikannya.",
    images: defaultTwitterImages,
  },
}

const sections = [
  {
    title: "Data yang kami kumpulkan",
    body: (
      <>
        <p>Dari formulir permintaan penawaran di situs ini kami menerima:</p>
        <ul>
          <li>Nama lengkap</li>
          <li>Alamat email</li>
          <li>Nomor WhatsApp</li>
          <li>Nama perusahaan atau usaha, jika Anda mengisinya</li>
          <li>Deskripsi kebutuhan website</li>
          <li>Pilihan layanan dan timeline</li>
          <li>Waktu formulir dikirim</li>
          <li>
            Bukti persetujuan: waktu persetujuan (<code>consentAt</code>), versi Kebijakan
            Privasi (<code>privacyVersion</code>), versi Syarat dan Ketentuan (
            <code>termsVersion</code>), dan ID permintaan (<code>requestId</code>)
          </li>
        </ul>
        <p>
          Jika Anda melanjutkan percakapan lewat WhatsApp, pesan tersebut juga kami
          terima. Isi percakapan di WhatsApp tunduk pada kebijakan privasi WhatsApp.
        </p>
      </>
    ),
  },
  {
    title: "Dasar pemrosesan",
    body: (
      <p>
        Kami memproses data ini atas persetujuan Anda. Persetujuan diberikan saat Anda
        mencentang kotak persetujuan di formulir sebelum mengirim. Anda dapat menarik
        persetujuan kapan saja.
      </p>
    ),
  },
  {
    title: "Tujuan penggunaan",
    body: (
      <>
        <ul>
          <li>Menghubungi Anda untuk membahas kebutuhan website</li>
          <li>Menyiapkan estimasi dan penawaran</li>
          <li>Menindaklanjuti permintaan yang Anda kirim</li>
          <li>Menyimpan catatan agar kami tidak menanyakan hal yang sama dua kali</li>
        </ul>
        <p>
          Kami tidak memakai data ini untuk iklan pihak ketiga dan tidak menjualnya.
        </p>
      </>
    ),
  },
  {
    title: "Penyimpanan dan keamanan",
    body: (
      <p>
        Data dikirim melalui koneksi HTTPS dan disimpan di layanan yang kami kelola.
        Akses dibatasi pada orang yang menangani permintaan Anda dan pihak yang disebut
        di bagian berikut.
      </p>
    ),
  },
  {
    title: "Pihak yang menerima data",
    body: (
      <>
        <ul>
          <li>Penyedia hosting yang menjalankan situs ini</li>
          <li>WhatsApp, jika Anda memilih melanjutkan percakapan lewat WhatsApp</li>
          <li>
            Layanan notifikasi internal lewat webhook, bila dikonfigurasi, untuk memberi tahu
            kami tentang permintaan baru
          </li>
          <li>
            Penyedia email (Resend, bila integrasi email diaktifkan) atau CRM yang kami
            gunakan untuk mencatat, mengirim konfirmasi penerimaan, dan menindaklanjuti
            permintaan Anda
          </li>
        </ul>
        <p>
          Formulir dapat diteruskan secara otomatis ke layanan notifikasi, email, atau CRM
          tersebut agar permintaan Anda tidak terlewat. Kami tidak membagikan data Anda ke
          pihak lain untuk tujuan pemasaran.
        </p>
      </>
    ),
  },
  {
    title: "Berapa lama data disimpan",
    body: (
      <p>
        Permintaan disimpan hingga 12 bulan sejak interaksi terakhir untuk
        menindaklanjuti penawaran dan mencatat histori proyek. Anda dapat meminta
        penghapusan lebih awal kapan saja lewat kontak di bagian Hak Anda.
      </p>
    ),
  },
  {
    title: "Hak Anda",
    body: (
      <p>
        Anda dapat meminta salinan, koreksi, atau penghapusan data Anda, dan dapat
        menarik persetujuan kapan saja. Kirim permintaan ke{" "}
        <a href={`mailto:${siteConfig.email}`} className="font-semibold text-primary underline underline-offset-2">
          {siteConfig.email}
        </a>{" "}
        dengan subjek &ldquo;Data Pribadi&rdquo;.
      </p>
    ),
  },
  {
    title: "Cookie dan analitik",
    body: (
      <>
        <p>
          Situs ini tidak memasang cookie iklan dan tidak menjual data kunjungan. Jika
          analitik diaktifkan, kami memakai Plausible, layanan analitik tanpa cookie yang tidak
          mengumpulkan data pribadi dan tidak melacak Anda antar-situs; skrip analitik hanya
          dimuat bila domain situs dikonfigurasi.
        </p>
        <p>
          Pilihan tema terang atau gelap disimpan di browser Anda dan tidak dikirim ke server.
        </p>
      </>
    ),
  },
  {
    title: "Perubahan kebijakan",
    body: (
      <p>
        Jika cara kami menangani data berubah, kami memperbarui halaman ini dan mengubah
        tanggal di bagian atas.
      </p>
    ),
  },
]

export default function PrivacyPage() {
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
            Kebijakan Privasi
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Terakhir diperbarui: 1 Januari 2027
          </p>

          <p className="mt-6 text-base leading-relaxed text-foreground">
            WebCraft mengumpulkan data terbatas dari formulir permintaan penawaran di {siteConfig.url}.
            Halaman ini menjelaskan data apa yang diambil, untuk apa, dan cara Anda
            mengendalikannya.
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
                  <a href={`mailto:${siteConfig.email}`} className="font-semibold text-primary underline underline-offset-2">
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

          <div className="mt-12 border-t border-border pt-8">
            <Link
              href="/order"
              className="text-sm font-semibold text-primary underline underline-offset-2"
            >
              Kembali ke formulir permintaan penawaran
            </Link>
          </div>
        </article>
      </div>
    </div>
  )
}
