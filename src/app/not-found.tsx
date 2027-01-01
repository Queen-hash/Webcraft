import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-muted/30 py-24">
      <div className="container">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            404
          </p>
          <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Halaman Tidak Ditemukan
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Alamat yang Anda buka tidak tersedia atau sudah dipindahkan. Kembali ke beranda atau
            lihat demo website kami.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg">
              <Link href="/">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Kembali ke beranda
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/demo">Lihat demo</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
