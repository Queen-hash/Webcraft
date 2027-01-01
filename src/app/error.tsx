"use client"

import Link from "next/link"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Error({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <section className="flex min-h-[70vh] items-center bg-muted/30 py-24">
      <div className="container">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Terjadi gangguan
          </p>
          <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Halaman Gagal Dimuat
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Maaf, terjadi kesalahan saat menampilkan halaman ini. Coba muat ulang atau kembali ke
            beranda.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button type="button" size="lg" onClick={() => reset()}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Coba lagi
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/">Kembali ke beranda</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
