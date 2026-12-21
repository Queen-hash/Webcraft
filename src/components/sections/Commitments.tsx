import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { RevealObserver } from "@/components/scroll/RevealObserver"
import { revealDelay } from "@/lib/reveal"

const commitments = [
  {
    id: "01",
    title: "Lingkup dan harga tertulis",
    body: "Anda menerima lingkup pekerjaan, harga, dan estimasi waktu sebelum proyek mulai. Kami tidak menambah biaya di tengah jalan tanpa persetujuan Anda.",
  },
  {
    id: "02",
    title: "Dua putaran revisi desain",
    body: "Setiap halaman mendapat dua putaran revisi desain. Revisi teks, warna, atau jarak setelah desain disetujui tidak dihitung. Perubahan arah atau fitur baru masuk sebagai pekerjaan tambahan, dan biayanya kami beri tahu sebelum dikerjakan.",
  },
  {
    id: "03",
    title: "Garansi bug 30 hari",
    body: "Bug pada fitur yang disepakati kami perbaiki tanpa biaya sampai 30 hari setelah peluncuran. Fitur baru, perubahan konten, dan gangguan dari hosting atau layanan pihak ketiga tidak termasuk.",
  },
  {
    id: "04",
    title: "Kode sumber dan domain milik Anda",
    body: "Domain kami daftarkan atas nama Anda sejak awal. Setelah pelunasan, kode sumber kami serahkan, jadi Anda bebas pindah hosting atau lanjut dengan pengembang lain.",
  },
  {
    id: "05",
    title: "Pembayaran dua tahap",
    body: "Anda membayar tahap pertama sebelum pengerjaan dan tahap kedua sebelum peluncuran. Persentase dan rinciannya tercantum di penawaran.",
  },
]

export function Commitments() {
  return (
    <section
      id="commitments"
      data-reveal-root
      className="section-pad scroll-mt-20 bg-muted/30"
      aria-labelledby="commitments-title"
    >
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p data-scroll-reveal style={revealDelay(0)} className="mb-3 text-sm font-semibold text-primary">
              Komitmen
            </p>
            <h2
              id="commitments-title"
              data-scroll-reveal
              style={revealDelay(60)}
              className="text-balance font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            >
              Janji yang Bisa Anda Tagih
            </h2>
            <p
              data-scroll-reveal
              style={revealDelay(120)}
              className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              Kami belum punya klien berbayar. Kelima poin berikut juga tercantum di halaman syarat, jadi Anda bisa memeriksanya sebelum membayar.
            </p>
            <Link
              href="/terms"
              data-scroll-reveal
              style={revealDelay(180)}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              Baca syarat dan ketentuan
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ol className="divide-y divide-border border-y border-border">
            {commitments.map((item, index) => (
              <li
                key={item.id}
                data-scroll-reveal
                style={revealDelay(80 + Math.min(index, 4) * 80)}
                className="grid gap-2 py-6 sm:grid-cols-[3rem_1fr] sm:gap-4"
              >
                <span className="font-heading text-sm font-bold tabular-nums text-primary">
                  {item.id}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold leading-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <RevealObserver />
    </section>
  )
}
