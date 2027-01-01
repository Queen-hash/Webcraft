"use client"

import Link from "next/link"
import { MessageSquare } from "lucide-react"
import { RevealObserver } from "@/components/scroll/RevealObserver"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { revealDelay } from "@/lib/reveal"
import { siteConfig } from "@/lib/site"

const faqs = [
  {
    question: "Apakah saya bisa melihat contoh hasil kerja sebelum memulai proyek?",
    answer:
      "Bisa. Empat demo interaktif di bagian Contoh Website bisa Anda buka dan coba sekarang. Anda juga dapat memeriksa harga, lingkup pekerjaan, estimasi waktu, dan garansi bug 30 hari yang tertulis di halaman Layanan dan Syarat. Jika perlu penjelasan, konsultasi awal tanpa biaya.",
  },
  {
    question: "Apakah saya terikat hosting dan domain WebCraft?",
    answer:
      "Tidak. Domain didaftarkan atas nama Anda, dan setelah pelunasan kode sumber menjadi milik Anda. Anda bisa memakai hosting kami atau pindah ke penyedia lain.",
  },
  {
    question: "Berapa kali saya bisa revisi desain?",
    answer:
      "Dua putaran revisi desain per halaman. Revisi teks, warna, atau jarak setelah desain disetujui tidak dihitung selama masih dalam lingkup. Perubahan arah desain atau fitur baru dihitung sebagai pekerjaan tambahan dan disepakati lebih dahulu.",
  },
  {
    question: "Bagaimana jika hasilnya tidak sesuai keinginan saya?",
    answer:
      "Anda melihat dan menyetujui desain sebelum pengembangan dimulai. Dua putaran revisi memberi ruang untuk menyesuaikan tampilan sebelum kode ditulis. Jika arah proyek berubah setelah desain disetujui, perubahan itu dibahas sebagai lingkup tambahan.",
  },
  {
    question: "Bagaimana cara pembayarannya?",
    answer:
      "Pembayaran dibagi dua tahap: uang muka sebelum pengerjaan dan pelunasan sebelum situs diluncurkan. Persentase dan rincian tercantum di penawaran.",
  },
  {
    question: "Apa yang dijamin selama 30 hari?",
    answer:
      "Perbaikan bug pada fitur yang sudah disepakati selama 30 hari kalender setelah peluncuran. Garansi tidak mencakup fitur baru, perubahan konten, atau masalah yang berasal dari layanan pihak ketiga seperti hosting, domain, dan jaringan.",
  },
  {
    question: "Berapa lama pengerjaannya?",
    answer:
      "Landing page 5–7 hari kerja, company profile 7–14 hari kerja, dan katalog produk 14–21 hari kerja. Waktu dihitung setelah uang muka diterima dan materi lengkap. Pengembangan khusus disepakati setelah lingkupnya jelas.",
  },
  {
    question: "Apakah harga sudah termasuk hosting dan domain?",
    answer:
      "Harga paket mencakup hosting 1 tahun dan SSL. Domain didaftarkan atas nama Anda, dan biaya domain disepakati terpisah di penawaran.",
  },
  {
    question: "Siapa yang mengerjakan proyek saya?",
    answer:
      "WebCraft adalah studio web independen. Anda berkomunikasi langsung lewat WhatsApp dan email yang tertera di situs ini, tanpa perantara.",
  },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
}

export function FAQ() {
  return (
    <section
      id="faq"
      data-reveal-root
      className="section-pad scroll-mt-20 bg-background"
      aria-labelledby="faq-title"
    >
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div data-scroll-reveal="subtle" style={revealDelay(0)}>
            <p className="mb-3 text-sm font-semibold text-primary">Pertanyaan Umum</p>
            <h2
              id="faq-title"
              className="text-balance font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            >
              Yang Sering Ditanyakan Sebelum Mulai
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
              Jika pertanyaan Anda belum terjawab, hubungi kami lewat WhatsApp.
            </p>
            <Link
              href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                "Halo WebCraft, saya mau bertanya soal pembuatan website"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              Konsultasi via WhatsApp
            </Link>
          </div>

          <div data-scroll-reveal="subtle" style={revealDelay(80)} className="w-full">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`item-${index}`}
                  className="border-x-0 border-t-0 border-b border-border bg-transparent px-0"
                >
                  <AccordionTrigger className="px-1 text-left text-base font-semibold text-foreground hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="px-1 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>

      <RevealObserver />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
    </section>
  )
}
