import { ImageResponse } from "next/og"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { siteConfig } from "@/lib/site"

const siteHost = new URL(siteConfig.url).host

const logoSrc = `data:image/png;base64,${readFileSync(
  join(process.cwd(), "public/images/logo-mark-light.png")
).toString("base64")}`

export const alt =
  "WebCraft, jasa pembuatan website company profile, landing page, dan katalog produk untuk bisnis di Indonesia"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0f172a",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 96,
              height: 96,
              borderRadius: 20,
              backgroundColor: "#f8fafc",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={54} height={62} alt="" />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 32, fontWeight: 700, color: "#f8fafc" }}>
              WebCraft
            </span>
            <span style={{ fontSize: 20, color: "#94a3b8" }}>{siteHost}</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ width: 96, height: 6, borderRadius: 3, backgroundColor: "#38bdf8" }} />
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: -1.5,
              color: "#f8fafc",
              maxWidth: 960,
            }}
          >
            Jasa pembuatan website untuk bisnis
          </div>
          <div style={{ fontSize: 30, lineHeight: 1.35, color: "#cbd5e1", maxWidth: 900 }}>
            Company profile, landing page, katalog produk, dan pengembangan khusus
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#94a3b8",
          }}
        >
          <span>Jakarta, Indonesia</span>
          <span>Konsultasi gratis lewat WhatsApp</span>
        </div>
      </div>
    ),
    size
  )
}
