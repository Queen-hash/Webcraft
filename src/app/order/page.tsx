"use client"

import { Suspense, useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { gsap } from "gsap"
import { useReducedMotion } from "@/hooks/useReducedMotion"
import { services } from "@/data/services"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn, formatRupiah } from "@/lib/utils"
import { TIMELINE_LABELS, TIMELINE_OPTIONS, validateLead } from "@/lib/lead-schema"
import { siteConfig } from "@/lib/site"
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle, Loader2, MessageSquare } from "lucide-react"

function createRequestId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID()
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (char) => {
    const rand = (Math.random() * 16) | 0
    const value = char === "x" ? rand : (rand & 0x3) | 0x8
    return value.toString(16)
  })
}

function OrderPageContent() {
  const searchParams = useSearchParams()
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null)
  const urlServiceId = searchParams.get("service")
  const serviceId =
    selectedServiceId ??
    (urlServiceId && services.some((s) => s.id === urlServiceId) ? urlServiceId : "landing-page")
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "saved" | "fallback">("idle")
  const [whatsappHref, setWhatsappHref] = useState<string | null>(null)
  const [leadReference, setLeadReference] = useState<string | null>(null)
  const [formError, setFormError] = useState("")
  const requestIdRef = useRef<string | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  const service = useMemo(
    () => services.find((s) => s.id === serviceId) ?? services[0],
    [serviceId]
  )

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
    if (submitState === "submitting" || submitState === "saved") return

    if (!requestIdRef.current) {
      requestIdRef.current = createRequestId()
    }
    const requestId = requestIdRef.current

    const parsed = validateLead({ serviceId: service.id, requestId, ...formData })
    if (!parsed.ok) {
      setSubmitState("idle")
      setFormError(Object.values(parsed.errors)[0] ?? "Periksa kembali data Anda.")
      return
    }

    setFormError("")
    setSubmitState("submitting")

    const openWhatsApp = (reference?: string) => {
      const message = [
        "Halo WebCraft, saya ingin meminta penawaran layanan website.",
        "",
        "*Detail Permintaan:*",
        `- Layanan: ${service.name}`,
        `- Harga: ${formatRupiah(service.price)}${service.startsFrom ? " (mulai dari)" : ""}`,
        `- Timeline: ${TIMELINE_LABELS[parsed.value.timeline]}`,
        ...(reference ? [`- Referensi: ${reference}`] : []),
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
      const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`
      setWhatsappHref(whatsappUrl)
      window.open(whatsappUrl, "_blank", "noopener,noreferrer")
    }

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ serviceId: service.id, requestId, ...formData }),
        keepalive: true,
      })
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; id?: string; errors?: Record<string, string>; message?: string }
        | null

      if (response.ok && data?.ok) {
        setLeadReference(data.id ?? null)
        setSubmitState("saved")
        openWhatsApp(data.id)
        return
      }

      if (response.status === 503) {
        setSubmitState("fallback")
        openWhatsApp()
        return
      }

      setSubmitState("idle")
      setFormError(
        (data?.errors && Object.values(data.errors)[0]) ||
          data?.message ||
          "Permintaan gagal disimpan. Coba lagi."
      )
    } catch {
      setSubmitState("fallback")
      openWhatsApp()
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
            Minta Penawaran Website
          </h1>
          <p className="text-base text-muted-foreground">
            Isi formulir di bawah. Kami menghubungi Anda lewat WhatsApp pada hari kerja, maksimal 1x24 jam, untuk membahas kebutuhan Anda.
          </p>
        </header>

        <p
          data-order-item
          className="mx-auto mb-8 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground"
        >
          Belum yakin? Lihat demo{" "}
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
          sebelum mengisi formulir.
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
                Detail Permintaan
              </h2>
              <CardDescription>Kolom bertanda * wajib diisi.</CardDescription>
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
                    placeholder="Jelaskan jenis bisnis, target pasar, fitur yang diinginkan, dan referensi desain."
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
                        {TIMELINE_OPTIONS.map((value) => (
                          <SelectItem key={value} value={value}>
                            {TIMELINE_LABELS[value]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="min-w-0 space-y-2">
                    <Label>Paket Terpilih</Label>
                    <div className="flex h-10 items-center gap-2 rounded-lg border border-border bg-muted px-3 text-sm font-medium text-foreground">
                      <span className="min-w-0 truncate">{service.name}</span>
                      <span className="ml-auto shrink-0">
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
                    disabled={submitState === "submitting" || submitState === "saved"}
                  >
                    {submitState === "submitting" ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                        Mengirim permintaan...
                      </>
                    ) : submitState === "saved" ? (
                      <>
                        <CheckCircle className="h-5 w-5" aria-hidden="true" />
                        Permintaan terkirim
                      </>
                    ) : submitState === "fallback" ? (
                      <>
                        <MessageSquare className="h-5 w-5" aria-hidden="true" />
                        Coba Simpan Ulang via WhatsApp
                        <ArrowRight className="h-5 w-5" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <MessageSquare className="h-5 w-5" aria-hidden="true" />
                        Kirim Permintaan via WhatsApp
                        <ArrowRight className="h-5 w-5" aria-hidden="true" />
                      </>
                    )}
                  </Button>

                  <div aria-live="polite" className="space-y-2 text-center text-xs leading-relaxed">
                    {submitState === "saved" && (
                      <>
                        {leadReference && (
                          <p className="text-muted-foreground">
                            Nomor referensi:{" "}
                            <span className="font-semibold text-foreground">{leadReference}</span>
                          </p>
                        )}
                        <p className="text-muted-foreground">
                          Permintaan tersimpan. WhatsApp dibuka di tab baru. Jika tidak terbuka,{" "}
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
                      </>
                    )}
                    {submitState === "fallback" && (
                      <p className="text-muted-foreground">
                        Penyimpanan otomatis gagal, jadi permintaan hanya terkirim lewat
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
                        Kami menghubungi Anda lewat WhatsApp pada hari kerja, maksimal 1x24 jam.
                        Data hanya dipakai untuk menindaklanjuti permintaan ini.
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
                <span className="font-heading text-2xl font-extrabold tracking-tight text-foreground">
                  {service.startsFrom && (
                    <span className="mr-1.5 align-middle text-sm font-semibold text-muted-foreground">
                      Mulai
                    </span>
                  )}
                  {formatRupiah(service.price)}
                </span>
                <p className="mt-0.5 text-xs text-muted-foreground">Sekali bayar</p>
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
                  href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Halo WebCraft, saya mau konsultasi paket website")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary underline underline-offset-2"
                >
                  Konsultasi gratis via WhatsApp.
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default function OrderPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-muted/30 pb-20 pt-24 sm:pt-28" />}>
      <OrderPageContent />
    </Suspense>
  )
}
