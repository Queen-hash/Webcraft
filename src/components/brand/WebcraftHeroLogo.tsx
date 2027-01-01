"use client"

import { useEffect, useRef, useState } from "react"

const WORDMARK = "WEBCRAFT"
const TAGLINE = "PRECISION WEB SYSTEMS"

const MARK_COLORS = {
  outer: "#0B0B0B",
  inner: "#0F294A",
  core: "#0B0B0B",
} as const

export interface WebcraftHeroLogoProps {
  /**
   * Nilai reveal 0..1 yang digerakkan frame (dipakai komposisi video Remotion).
   * Jika tidak diisi, logo memakai IntersectionObserver + transisi CSS situs.
   */
  progress?: number
  markSize?: number
  wordSize?: number
  taglineSize?: number
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))
const segment = (progress: number, start: number, end: number) =>
  clamp01((progress - start) / (end - start))
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)
const easeOutBack = (t: number) => {
  const c1 = 1.70158
  const c3 = c1 + 1
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
}

export function WebcraftHeroLogo({
  progress,
  markSize = 260,
  wordSize = 64,
  taglineSize = 20,
}: WebcraftHeroLogoProps = {}) {
  const logoRef = useRef<HTMLDivElement>(null)
  const [revealed, setRevealed] = useState(false)
  const driven = progress !== undefined

  useEffect(() => {
    if (driven) return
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
  }, [driven])

  const p = clamp01(progress ?? 0)

  // Frame-driven choreography for video renders. Every value is a pure
  // function of `progress`; the site path below is unchanged.
  const drawOn = (start: number, end: number) =>
    driven
      ? {
          pathLength: 1,
          stroke: MARK_COLORS.outer,
          strokeWidth: 2,
          strokeLinejoin: "round" as const,
          vectorEffect: "non-scaling-stroke" as const,
          strokeDasharray: 1,
          strokeDashoffset: 1 - easeOutCubic(segment(p, start, end)),
        }
      : {}
  const fillOn = (start: number, end: number) =>
    driven ? { fillOpacity: segment(p, start, end) } : {}

  const wordRise = driven ? easeOutCubic(segment(p, 0.42, 0.76)) : 1
  const wordOpacity = driven ? segment(p, 0.42, 0.58) : 1
  const coreIn = driven ? easeOutBack(segment(p, 0.48, 0.70)) : 1
  const coreOpacity = driven ? segment(p, 0.46, 0.62) : 1
  const outerShift = driven
    ? (1 - easeOutCubic(segment(p, 0, 0.45))) * 10
    : 0
  const innerShift = driven
    ? (1 - easeOutCubic(segment(p, 0.1, 0.55))) * 12
    : 0

  return (
    <div
      ref={logoRef}
      data-revealed={driven || revealed ? "true" : "false"}
      className="webcraft-logo group mx-auto flex max-w-60 select-none flex-col items-center justify-center"
      style={
        driven
          ? {
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              maxWidth: markSize * 2.8,
              margin: "0 auto",
              userSelect: "none",
            }
          : undefined
      }
    >
      <svg
        viewBox="0 0 200 216"
        aria-hidden="true"
        focusable="false"
        className="mb-4 h-40 w-40 overflow-visible"
        style={
          driven
            ? {
                width: markSize,
                height: Math.round(markSize * 1.08),
                marginBottom: Math.round(markSize * 0.05),
                overflow: "visible",
              }
            : undefined
        }
      >
        <g
          className="webcraft-mark-layer webcraft-mark-layer-outer fill-[#0B0B0B] dark:fill-white"
          fill={MARK_COLORS.outer}
          style={
            driven
              ? {
                  transformBox: "fill-box",
                  transformOrigin: "center",
                  transform: `translateY(${outerShift}px)`,
                }
              : undefined
          }
        >
          <polygon
            points="146,43 100,16 20,62 20,154 46,169 76,152 76,134 46,151 38,146 38,72 100,36 130,53"
            stroke={driven ? MARK_COLORS.outer : undefined}
            {...drawOn(0.0, 0.4)}
            {...fillOn(0.18, 0.42)}
          />
          <polygon
            points="60,177 100,200 122,187 122,169 100,182 76,168"
            stroke={driven ? MARK_COLORS.outer : undefined}
            {...drawOn(0.08, 0.46)}
            {...fillOn(0.26, 0.48)}
          />
          <polygon
            points="180,88 180,154 136,179 136,161 162,146 162,98"
            stroke={driven ? MARK_COLORS.outer : undefined}
            {...drawOn(0.05, 0.44)}
            {...fillOn(0.24, 0.46)}
          />
        </g>

        <g
          className="webcraft-mark-layer webcraft-mark-layer-inner fill-[#0F294A] dark:fill-[#2B66A8]"
          fill={MARK_COLORS.inner}
          style={
            driven
              ? {
                  transformBox: "fill-box",
                  transformOrigin: "center",
                  transform: `translateX(${innerShift}px)`,
                }
              : undefined
          }
        >
          <polygon
            points="132,72 100,54 48,84 48,132 100,162 122,149 122,131 100,144 66,124 66,92 100,72 116,81"
            stroke={driven ? MARK_COLORS.inner : undefined}
            {...drawOn(0.16, 0.55)}
            {...fillOn(0.36, 0.58)}
          />
          <polygon
            points="108,92 170,56 180,62 180,78 148,97 148,146 132,155 132,108 108,122"
            stroke={driven ? MARK_COLORS.inner : undefined}
            {...drawOn(0.22, 0.6)}
            {...fillOn(0.42, 0.62)}
          />
        </g>

        <g
          className="webcraft-mark-layer webcraft-mark-layer-core fill-[#0B0B0B] dark:fill-white"
          fill={MARK_COLORS.core}
          style={
            driven
              ? {
                  transformBox: "fill-box",
                  transformOrigin: "center",
                  transform: `scale(${0.4 + 0.6 * coreIn})`,
                  opacity: coreOpacity,
                }
              : undefined
          }
        >
          <polygon points="76,96 96,108 96,130 76,118" />
        </g>
      </svg>

      <span
        className="webcraft-wordmark-mask block"
        style={
          driven
            ? {
                display: "block",
                overflow: "hidden",
                paddingBottom: Math.round(wordSize * 0.06),
              }
            : undefined
        }
      >
        <span
          className="webcraft-wordmark block font-heading text-2xl font-bold uppercase tracking-[0.14em] text-[#0B0B0B] dark:text-white sm:text-3xl"
          style={
            driven
              ? {
                  display: "block",
                  fontFamily: '"Poppins", ui-sans-serif, system-ui, sans-serif',
                  fontSize: wordSize,
                  fontWeight: 700,
                  lineHeight: 1.08,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#0B0B0B",
                  opacity: wordOpacity,
                  transform: `translateY(${(1 - wordRise) * 112}%)`,
                }
              : undefined
          }
        >
          {WORDMARK}
        </span>
      </span>

      <p
        className="mt-1.5 font-heading text-[10px] font-medium uppercase tracking-[0.26em] text-[#0F294A] dark:text-slate-400 sm:text-[11px]"
        style={
          driven
            ? {
                marginTop: Math.round(wordSize * 0.14),
                marginBottom: 0,
                fontFamily: '"Poppins", ui-sans-serif, system-ui, sans-serif',
                fontSize: taglineSize,
                fontWeight: 500,
                letterSpacing: "0.26em",
                textTransform: "uppercase",
                color: "#0F294A",
                lineHeight: 1.3,
                whiteSpace: "nowrap",
              }
            : undefined
        }
      >
        <span
          className="sr-only"
          style={
            driven
              ? {
                  position: "absolute",
                  width: 1,
                  height: 1,
                  padding: 0,
                  margin: -1,
                  overflow: "hidden",
                  clip: "rect(0 0 0 0)",
                  whiteSpace: "nowrap",
                }
              : undefined
          }
        >
          {TAGLINE}
        </span>
        <span aria-hidden="true">
          {TAGLINE.split("").map((character, index) => {
            const charStart = 0.58 + index * 0.01
            const charEnd = charStart + 0.1
            const charOpacity = driven ? segment(p, charStart, charStart + 0.05) : 1
            const charLift = driven
              ? (1 - easeOutCubic(segment(p, charStart, charEnd))) * 8
              : 0

            return character === " " ? (
              <span key={`space-${index}`}> </span>
            ) : (
              <span
                key={`${character}-${index}`}
                className="webcraft-tagline-char"
                style={{
                  transitionDelay: `${0.45 + index * 0.02}s`,
                  ...(driven
                    ? {
                        display: "inline-block",
                        opacity: charOpacity,
                        transform: `translateY(${charLift}px)`,
                      }
                    : {}),
                }}
              >
                {character}
              </span>
            )
          })}
        </span>
      </p>
    </div>
  )
}
