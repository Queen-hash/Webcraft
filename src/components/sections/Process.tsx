"use client"

import { useEffect, useRef, useState } from "react"
import { processSteps } from "@/data/services"
import { RevealObserver } from "@/components/scroll/RevealObserver"
import { Badge } from "@/components/ui/badge"
import { revealDelay } from "@/lib/reveal"
import { cn } from "@/lib/utils"

type Connector = { id: string; d: string }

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
            Proses kerja yang transparan, dua putaran revisi desain, dan estimasi waktu
            yang disepakati sebelum proyek dimulai.
          </p>
        </header>

        <div ref={boardRef} className="process-board relative mx-auto max-w-5xl">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full md:block"
          >
            {connectors.map((connector) => (
              <path key={connector.id} d={connector.d} className="process-connector" />
            ))}
          </svg>

          <ol className="relative z-10 grid items-start gap-5 md:grid-cols-2 md:gap-x-10 md:gap-y-8 lg:gap-x-16 lg:gap-y-10">
            {processSteps.map((step, index) => {
              const alignRight = index % 2 === 1

              return (
                <li
                  key={step.id}
                  data-process-step
                  data-scroll-reveal
                  style={revealDelay((index % 2) * 90)}
                  className={cn(
                    "process-step flex justify-center",
                    alignRight ? "md:mt-10 md:justify-end lg:mt-12" : "md:justify-start"
                  )}
                >
                  <article
                    ref={(node) => {
                      cardRefs.current[index] = node
                    }}
                    className="process-card w-full max-w-[26rem] rounded-2xl border border-border bg-card p-5 sm:p-6"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="process-number font-heading text-3xl font-extrabold leading-none tracking-tight tabular-nums">
                        {String(step.id).padStart(2, "0")}
                      </span>
                      <h3 className="font-heading text-lg font-bold leading-snug text-foreground sm:text-xl">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                    <ul className="process-details mt-4 space-y-1.5 border-t border-border pt-3.5">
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
