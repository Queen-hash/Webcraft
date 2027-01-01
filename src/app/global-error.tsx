"use client"

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="id">
      <body className="flex min-h-screen items-center justify-center bg-slate-50 px-6 text-slate-900">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-bold tracking-tight">Terjadi Gangguan Sistem</h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Maaf, halaman tidak dapat dimuat saat ini. Silakan coba beberapa saat lagi.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Muat ulang
          </button>
        </div>
      </body>
    </html>
  )
}
