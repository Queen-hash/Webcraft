import Link from "next/link"

interface DemoHandoffBarProps {
  demoName: string
  serviceId: string
}

export function DemoHandoffBar({ demoName, serviceId }: DemoHandoffBarProps) {
  return (
    <aside
      aria-label={`Demo WebCraft: ${demoName}`}
      className="relative z-50 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 border-b border-white/10 bg-[#0f172a] px-4 py-2.5 text-center text-[0.8rem] leading-5 text-slate-100 sm:text-sm"
    >
      <p className="text-slate-300">
        <span className="font-semibold text-white">Demo WebCraft</span>
        <span aria-hidden="true"> &middot; </span>
        <span>{demoName}</span>
      </p>
      <nav
        aria-label="Navigasi demo WebCraft"
        className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1"
      >
        <Link
          href="/demo"
          className="font-medium text-white underline decoration-white/35 underline-offset-4 transition-colors hover:decoration-white focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
        >
          Lihat semua demo
        </Link>
        <Link
          href={`/order?service=${serviceId}`}
          className="inline-flex items-center rounded-full bg-white px-3 py-1 font-semibold text-[#0f172a] transition-colors hover:bg-sky-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
        >
          Konsultasi website ini
        </Link>
      </nav>
    </aside>
  )
}
