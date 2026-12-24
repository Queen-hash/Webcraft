"use client"

import { useEffect, useRef, useState } from "react"
import { processSteps } from "@/data/services"
import { RevealObserver } from "@/components/scroll/RevealObserver"
import { Badge } from "@/components/ui/badge"
import { revealDelay } from "@/lib/reveal"
import { cn } from "@/lib/utils"

type Connector = { id: string; d: string }

const cardRotations = [
  "rotate-[-1.4deg] md:rotate-[-2.2deg]",
  "rotate-[1.2deg] md:rotate-[2deg]",
  "rotate-[-1.1deg] md:rotate-[-1.8deg]",
  "rotate-[1.3deg] md:rotate-[2.1deg]",
  "rotate-[-1.2deg] md:rotate-[-1.9deg]",
]

function PushPin({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M16 3a1 1 0 0 1 .117 1.993l-.117 .007v4.764l1.894 3.789a1 1 0 0 1 .1 .331l.006 .116v2a1 1 0 0 1 -.883 .993l-.117 .007h-4v4a1 1 0 0 1 -1.993 .117l-.007 -.117v-4h-4a1 1 0 0 1 -.993 -.883l-.007 -.117v-2a1 1 0 0 1 .06 -.34l.046 -.107l1.894 -3.791v-4.762a1 1 0 0 1 -.117 -1.993l.117 -.007h8z" />
    </svg>
  )
}

function offsetWithin(el: HTMLElement, ancestor: HTMLElement) {
  let x = 0
  let y = 0
  let node: HTMLElement | null = el
  while (node && node !== ancestor) {
    x += node.offsetLeft
    y += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  return { x, y }
}

export function Process() {
  const boardRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<Array<HTMLElement | null>>([])
  const [connectors, setConnectors] = useState<Connector[]>([])

  useEffect(() => {
    const board = boardRef.current
    if (!board) return

    const desktop = window.matchMedia("(min-width: 768px)")
    let frame = 0
    let cancelled = false

    const measure = () => {
      frame = 0
      if (cancelled) return
      if (!desktop.matches) {
        setConnectors((prev) => (prev.length === 0 ? prev : []))
        return
      }

      const cards = cardRefs.current.filter((card): card is HTMLElement => card !== null)
      const boxes = cards.map((card) => {
        const { x, y } = offsetWithin(card, board)
        return {
          left: x,
          top: y,
          right: x + card.offsetWidth,
          width: card.offsetWidth,
          height: card.offsetHeight,
        }
      })

      const next: Connector[] = []
      for (let index = 0; index < boxes.length - 1; index += 1) {
        const from = boxes[index]
        const to = boxes[index + 1]
        const goingRight = to.left + to.width / 2 > from.left + from.width / 2
        const startX = goingRight ? from.right - 12 : from.left + 12
        const startY = from.top + from.height * 0.62
        const endX = goingRight ? to.left + 12 : to.right - 12
        const endY = to.top + to.height * 0.3
        const midX = startX + (endX - startX) / 2
        next.push({
          id: `${index}-${index + 1}`,
          d: `M ${Math.round(startX)} ${Math.round(startY)} C ${Math.round(midX)} ${Math.round(startY)}, ${Math.round(midX)} ${Math.round(endY)}, ${Math.round(endX)} ${Math.round(endY)}`,
        })
      }
      setConnectors((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next))
    }

    const schedule = () => {
      if (cancelled || frame) return
      frame = window.requestAnimationFrame(measure)
    }

    schedule()

    const observer = new ResizeObserver(schedule)
    observer.observe(board)
    for (const card of cardRefs.current) {
      if (card) observer.observe(card)
    }
    desktop.addEventListener("change", schedule)

    return () => {
      cancelled = true
      if (frame) window.cancelAnimationFrame(frame)
      observer.disconnect()
      desktop.removeEventListener("change", schedule)
    }
  }, [])

  return (
    <section
      id="process"
      data-reveal-root
      className="section-pad scroll-mt-20 overflow-x-clip bg-muted/30"
      aria-labelledby="process-title"
    >
      <div className="container">
        <header className="relative mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <Badge data-scroll-reveal style={revealDelay(0)} className="mb-4">
            Proses Kerja
          </Badge>
          <h2
            id="process-title"
            data-scroll-reveal
            style={revealDelay(70)}
            className="text-balance font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Dari Ide Hingga Online
          </h2>
          <p
            data-scroll-reveal
            style={revealDelay(140)}
            className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Proses transparan, dua putaran revisi desain, dan estimasi timeline yang
            disepakati sebelum mulai.
          </p>
        </header>

        <div ref={boardRef} className="process-board relative mx-auto max-w-5xl">
          <div
            aria-hidden="true"
            className="process-paper pointer-events-none absolute -inset-x-4 -inset-y-8"
          />
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full md:block"
          >
            {connectors.map((connector) => (
              <path key={connector.id} d={connector.d} className="process-connector" />
            ))}
          </svg>

          <ol className="relative z-10 grid items-start gap-7 md:grid-cols-2 md:gap-x-12 md:gap-y-10 lg:gap-x-20 lg:gap-y-12">
            {processSteps.map((step, index) => {
              const tone = index % 2 === 0 ? "accent" : "ink"
              const alignRight = index % 2 === 1

              return (
                <li
                  key={step.id}
                  data-process-step
                  data-scroll-reveal
                  style={revealDelay((index % 2) * 90)}
                  className={cn(
                    "process-step flex justify-center",
                    alignRight ? "md:mt-14 md:justify-end lg:mt-16" : "md:justify-start"
                  )}
                >
                  <article
                    ref={(node) => {
                      cardRefs.current[index] = node
                    }}
                    data-tone={tone}
                    className={cn(
                      "process-card w-full max-w-[26rem] rounded-[1.75rem] border border-border bg-card p-2.5",
                      cardRotations[index % cardRotations.length]
                    )}
                  >
                    <div className="flex justify-center pb-2.5 pt-1">
                      <PushPin className="process-pin h-7 w-7" />
                    </div>
                    <div className="process-panel rounded-[1.2rem] border p-5 sm:p-6">
                      <span className="process-number block font-heading text-4xl font-extrabold leading-none tracking-tight tabular-nums sm:text-[2.75rem]">
                        {String(step.id).padStart(2, "0")}
                      </span>
                      <h3 className="mt-2.5 font-heading text-lg font-bold leading-snug text-foreground sm:text-xl">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                      <ul className="process-details mt-4 space-y-1.5 border-t pt-3.5">
                        {step.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2 text-xs leading-snug text-muted-foreground sm:text-[0.8125rem]"
                          >
                            <span
                              className="process-bullet mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                              aria-hidden="true"
                            />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
      <RevealObserver />
    </section>
  )
}
