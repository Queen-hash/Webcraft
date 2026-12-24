"use client"

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useReducedMotion } from "@/hooks/useReducedMotion"
import { services } from "@/data/services"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn, discountPercent, formatRupiah } from "@/lib/utils"
import { validateLead } from "@/lib/lead-schema"
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle, Loader2, MessageSquare } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const WA_NUMBER = "6285926512865"

function subscribeToLocation(onChange: () => void) {
  window.addEventListener("popstate", onChange)
  return () => window.removeEventListener("popstate", onChange)
}

function getLocationSnapshot() {
  return window.location.search
}

function getServerLocationSnapshot() {
  return ""
}

export default function OrderPage() {
  const search = useSyncExternalStore(
    subscribeToLocation,
    getLocationSnapshot,
    getServerLocationSnapshot
  )
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null)
  const urlServiceId = new URLSearchParams(search).get("service")
  const serviceId =
    selectedServiceId ??
    (urlServiceId && services.some((s) => s.id === urlServiceId) ? urlServiceId : "landing-page")
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "saved" | "fallback">("idle")
  const [whatsappHref, setWhatsappHref] = useState<string | null>(null)
  const [formError, setFormError] = useState("")
  const sectionRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  const service = useMemo(
    () => services.find((s) => s.id === serviceId) ?? services[1],
    [serviceId]
  )
  const hasDiscount = service.originalPrice > service.price

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    description: "",
    timeline: "asap",
    consent: false,
    website: "",
  })

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return

    const ctx = gsap.context(() => {
      const el = sectionRef.current!
      const items = el.querySelectorAll("[data-order-item]")
      gsap.set(items, { opacity: 0, y: 20 })
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (submitState === "submitting") return

    const parsed = validateLead({ serviceId: service.id, ...formData })
    if (!parsed.ok) {
      setSubmitState("idle")
      setFormError(Object.values(parsed.errors)[0] ?? "Periksa kembali data Anda.")
      return
    }

    setFormError("")
    setSubmitState("submitting")

    const message = [
      "Halo WebCraft, saya ingin memesan layanan website.",
      "",
      "*Detail Pemesanan:*",
      `- Layanan: ${service.name}`,
      hasDiscount
        ? `- Harga promo: ${formatRupiah(service.price)} (harga normal ${formatRupiah(service.originalPrice)})`
        : `- Harga: ${formatRupiah(service.price)}${service.startsFrom ? " (mulai dari)" : ""}`,
      `- Timeline: ${parsed.value.timeline}`,
      "",
      "*Data Kontak:*",
      `- Nama: ${parsed.value.name}`,
      `- Email: ${parsed.value.email}`,
      `- WhatsApp: ${parsed.value.phone}`,
      `- Perusahaan: ${parsed.value.company || "-"}`,
      "",
      "*Deskripsi Kebutuhan:*",
      parsed.value.description,
    ].join("\n")

    const whatsappUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`

    // Open WhatsApp inside the submit gesture so pop-up blockers keep allowing it,
    // then persist the lead in the background with keepalive so it survives unload.
    setWhatsappHref(whatsappUrl)
    window.open(whatsappUrl, "_blank", "noopener,noreferrer")

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ serviceId: service.id, ...formData }),
        keepalive: true,
      })
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; errors?: Record<string, string>; message?: string }
        | null

      if (response.ok && data?.ok) {
        setSubmitState("saved")
        return
      }

      if (response.status === 503) {
        setSubmitState("fallback")
        return
      }

      setSubmitState("idle")
      setFormError(
        (data?.errors && Object.values(data.errors)[0]) ||
          data?.message ||
          "Pesanan gagal disimpan. Coba lagi."
      )
    } catch {
      setSubmitState("fallback")
    }
  }

  const handleConsentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, consent: e.target.checked }))
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <div ref={sectionRef} className="bg-muted/30 pb-20 pt-24 sm:pt-28">
      <div className="container">
        <header data-order-item className="mx-auto mb-10 max-w-2xl text-center">
          <Link
            href="/"
            className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke beranda
          </Link>
          <h1 className="mb-3 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Form Pemesanan Website
          </h1>
          <p className="text-base text-muted-foreground">
            Isi form di bawah, kami hubungi Anda via WhatsApp dalam 1x24 jam untuk diskusi kebutuhan detail.
          </p>
        </header>

        <p
          data-order-item
          className="mx-auto mb-8 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground"
        >
          Belum yakin? Buka demo{" "}
          <Link
            href="/demo/property"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            Properti
          </Link>
          ,{" "}
          <Link
            href="/demo/cafe"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            Kafe
          </Link>
          ,{" "}
          <Link
            href="/demo/katalog"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            Katalog
          </Link>
          , dan{" "}
          <Link
            href="/demo/saas"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            SaaS
          </Link>{" "}
          dulu sebelum mengisi form.
        </p>

        {/* Package picker */}
        <div data-order-item className="mx-auto mb-8 grid max-w-3xl grid-cols-2 gap-2 sm:grid-cols-4">
          {services.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedServiceId(s.id)}
              aria-pressed={s.id === serviceId}
              className={cn(
                "rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-colors sm:text-sm",
                s.id === serviceId
                  ? "border-primary bg-primary text-on-primary"
                  : "border-border bg-card text-foreground hover:border-primary/60"
              )}
            >
              <span className="block leading-tight">{s.name}</span>
              <span
                className={cn(
                  "mt-0.5 block text-[0.7rem] font-normal",
                  s.id === serviceId ? "text-on-primary/75" : "text-muted-foreground"
                )}
              >
                {s.startsFrom ? `Mulai ${formatRupiah(s.price)}` : formatRupiah(s.price)}
              </span>
            </button>
          ))}
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          {/* Form */}
          <Card data-order-item>
            <CardHeader>
              <h2 className="font-heading text-xl font-extrabold leading-none tracking-tight">
                Detail Pemesanan
              </h2>
              <CardDescription>Field bertanda * wajib diisi.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="relative space-y-5">
                <div
                  aria-hidden="true"
                  className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
                >
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nama Lengkap *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      autoComplete="name"
                      placeholder="Contoh: Budi Santoso"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      autoComplete="email"
                      placeholder="Contoh: budi@perusahaan.com"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Nomor WhatsApp *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      autoComplete="tel"
                      placeholder="Contoh: 081234567890"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Nama Perusahaan/Usaha</Label>
                    <Input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      autoComplete="organization"
                      placeholder="Opsional"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Deskripsi Kebutuhan Website *</Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Jelaskan jenis bisnis, target pasar, fitur yang diinginkan, referensi desain, dll."
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="min-w-0 space-y-2">
                    <Label htmlFor="timeline">Timeline Diinginkan</Label>
                    <Select
                      value={formData.timeline}
                      onValueChange={(v) => setFormData((prev) => ({ ...prev, timeline: v }))}
                    >
                      <SelectTrigger id="timeline">
                        <SelectValue placeholder="Pilih timeline" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="asap">Secepatnya</SelectItem>
                        <SelectItem value="1-2-weeks">1-2 Minggu</SelectItem>
                        <SelectItem value="1-month">1 Bulan</SelectItem>
                        <SelectItem value="flexible">Fleksibel</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="min-w-0 space-y-2">
                    <Label>Paket Terpilih</Label>
                    <div className="flex h-10 items-center gap-2 rounded-lg border border-border bg-muted px-3 text-sm font-medium text-foreground">
                      <span className="min-w-0 truncate">{service.name}</span>
                      {hasDiscount && (
                        <span className="ml-auto shrink-0 text-xs font-normal text-muted-foreground line-through">
                          {formatRupiah(service.originalPrice)}
                        </span>
                      )}
                      <span className={cn("shrink-0", !hasDiscount && "ml-auto")}>
                        {service.startsFrom && <span className="mr-1 text-xs font-normal text-muted-foreground">Mulai</span>}
                        {formatRupiah(service.price)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <input
                    id="consent"
                    name="consent"
                    type="checkbox"
                    required
                    checked={formData.consent}
                    onChange={handleConsentChange}
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-accent"
                  />
                  <div className="space-y-1">
                    <Label
                      htmlFor="consent"
                      className="block text-sm font-normal leading-relaxed text-foreground"
                    >
                      Saya setuju dengan Syarat dan Ketentuan, dan setuju WebCraft
                      menyimpan serta memproses data di atas untuk menindaklanjuti
                      permintaan ini.
                    </Label>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Baca{" "}
                      <Link
                        href="/terms"
                        className="font-semibold text-primary underline underline-offset-2"
                      >
                        Syarat dan Ketentuan
                      </Link>{" "}
                      dan{" "}
                      <Link
                        href="/privacy"
                        className="font-semibold text-primary underline underline-offset-2"
                      >
                        Kebijakan Privasi
                      </Link>{" "}
                      untuk detail lingkup, pembayaran, data yang disimpan, dan cara
                      meminta penghapusan.
                    </p>
                  </div>
                </div>

                <div className="space-y-3 border-t border-border pt-5">
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={submitState === "submitting"}
                  >
                    {submitState === "submitting" ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                        Menyimpan pesanan...
                      </>
                    ) : submitState === "saved" ? (
                      <>
                        <CheckCircle className="h-5 w-5" aria-hidden="true" />
                        Pesanan terkirim
                      </>
                    ) : (
                      <>
                        <MessageSquare className="h-5 w-5" aria-hidden="true" />
                        Kirim Pesanan ke WhatsApp
                        <ArrowRight className="h-5 w-5" aria-hidden="true" />
                      </>
                    )}
                  </Button>

                  <div aria-live="polite" className="space-y-2 text-center text-xs leading-relaxed">
                    {submitState === "saved" && (
                      <p className="text-muted-foreground">
                        Pesanan tersimpan. WhatsApp dibuka di tab baru. Jika tidak terbuka,{" "}
                        <a
                          href={whatsappHref ?? "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-primary underline underline-offset-2"
                        >
                          buka WhatsApp di sini
                        </a>
                        .
                      </p>
                    )}
                    {submitState === "fallback" && (
                      <p className="text-muted-foreground">
                        Penyimpanan otomatis gagal, jadi pesanan hanya terkirim lewat
                        WhatsApp.{" "}
                        <a
                          href={whatsappHref ?? "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-primary underline underline-offset-2"
                        >
                          Buka WhatsApp
                        </a>{" "}
                        dan pastikan pesan terkirim.
                      </p>
                    )}
                    {formError && (
                      <p
                        role="alert"
                        className="flex items-start justify-center gap-1.5 text-destructive"
                      >
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{formError}</span>
                      </p>
                    )}
                    {submitState === "idle" && (
                      <p className="text-muted-foreground">
                        Kami menghubungi lewat WhatsApp pada hari kerja. Data hanya dipakai
                        untuk menindaklanjuti permintaan ini.
                      </p>
                    )}
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Summary */}
          <Card data-order-item className="lg:sticky lg:top-24">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">{service.name}</CardTitle>
              <CardDescription>{service.shortDescription}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-xl bg-muted px-4 py-3">
                {hasDiscount && (
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <span className="text-sm text-muted-foreground line-through">
                      {formatRupiah(service.originalPrice)}
                    </span>
                    <Badge variant="accent" className="px-2 py-0 text-[0.65rem]">
                      Hemat {discountPercent(service.originalPrice, service.price)}%
                    </Badge>
                  </div>
                )}
                <span className="font-heading text-2xl font-extrabold tracking-tight text-foreground">
                  {service.startsFrom && (
                    <span className="mr-1.5 align-middle text-sm font-semibold text-muted-foreground">
                      Mulai
                    </span>
                  )}
                  {formatRupiah(service.price)}
                </span>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {hasDiscount ? "Harga promo, sekali bayar" : "Sekali bayar"}
                </p>
              </div>

              <ul className="space-y-2 text-sm">
                {service.features.slice(0, 6).map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-foreground">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="leading-snug">{feature}</span>
                  </li>
                ))}
                {service.features.length > 6 && (
                  <li className="pl-6 text-xs text-muted-foreground">
                    +{service.features.length - 6} fitur lainnya
                  </li>
                )}
              </ul>

              <div className="rounded-xl border border-border p-3 text-xs leading-relaxed text-muted-foreground">
                Belum yakin paket mana yang cocok?{" "}
                <a
                  href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Halo WebCraft, saya mau konsultasi paket website")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary underline underline-offset-2"
                >
                  Chat dulu, gratis.
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
