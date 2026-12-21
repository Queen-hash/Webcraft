"use client"

import { useEffect, useRef, useState } from "react"

const WORDMARK = "WEBCRAFT"
const TAGLINE = "PRECISION WEB SYSTEMS"

export function WebcraftHeroLogo() {
  const logoRef = useRef<HTMLDivElement>(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const node = logoRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        setRevealed(true)
        observer.disconnect()
      },
      { threshold: 0.35, rootMargin: "0px 0px -8% 0px" },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={logoRef}
      data-revealed={revealed ? "true" : "false"}
      className="webcraft-logo group mx-auto flex max-w-[240px] select-none flex-col items-center justify-center"
    >
      <svg
        viewBox="0 0 200 216"
        aria-hidden="true"
        focusable="false"
        className="mb-4 h-40 w-40 overflow-visible"
      >
        <g className="webcraft-mark-layer webcraft-mark-layer-outer fill-[#0B0B0B] dark:fill-white">
          <polygon points="146,43 100,16 20,62 20,154 46,169 76,152 76,134 46,151 38,146 38,72 100,36 130,53" />
          <polygon points="60,177 100,200 122,187 122,169 100,182 76,168" />
          <polygon points="180,88 180,154 136,179 136,161 162,146 162,98" />
        </g>

        <g className="webcraft-mark-layer webcraft-mark-layer-inner fill-[#0F294A] dark:fill-[#2B66A8]">
          <polygon points="132,72 100,54 48,84 48,132 100,162 122,149 122,131 100,144 66,124 66,92 100,72 116,81" />
          <polygon points="108,92 170,56 180,62 180,78 148,97 148,146 132,155 132,108 108,122" />
        </g>

        <g className="webcraft-mark-layer webcraft-mark-layer-core fill-[#0B0B0B] dark:fill-white">
          <polygon points="76,96 96,108 96,130 76,118" />
        </g>
      </svg>

      <span className="webcraft-wordmark-mask block">
        <span className="webcraft-wordmark block font-heading text-2xl font-bold uppercase tracking-[0.14em] text-[#0B0B0B] dark:text-white sm:text-3xl">
          {WORDMARK}
        </span>
      </span>

      <p className="mt-1.5 font-heading text-[10px] font-medium uppercase tracking-[0.26em] text-[#0F294A] dark:text-slate-400 sm:text-[11px]">
        <span className="sr-only">{TAGLINE}</span>
        <span aria-hidden="true">
          {TAGLINE.split("").map((character, index) =>
            character === " " ? (
              <span key={`space-${index}`}> </span>
            ) : (
              <span
                key={`${character}-${index}`}
                className="webcraft-tagline-char"
                style={{ transitionDelay: `${0.45 + index * 0.02}s` }}
              >
                {character}
              </span>
            ),
          )}
        </span>
      </p>
    </div>
  )
}
