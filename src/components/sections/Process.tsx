"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useReducedMotion } from "@/hooks/useReducedMotion"
import { processSteps } from "@/data/services"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { MessageSquare, FileText, Code, Rocket, CheckCircle, Palette } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const iconMap = { MessageSquare, FileText, Code, Rocket, CheckCircle, Palette }

export function Process() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return

    const ctx = gsap.context(() => {
      const section = sectionRef.current!
      const heading = section.querySelectorAll("[data-process-heading]")
      const steps = section.querySelectorAll<HTMLElement>("[data-process-step]")
      const list = section.querySelector<HTMLElement>("[data-process-list]")
      const progress = section.querySelector<HTMLElement>("[data-process-progress]")

      gsap.set(heading, { opacity: 0, y: 16 })
      gsap.set(steps, { opacity: 0, y: 20 })

      gsap.to(heading, {
        opacity: 1,
        y: 0,
        duration: 0.45,
        stagger: 0.07,
        ease: "power2.out",
        scrollTrigger: { trigger: section, start: "top 82%", once: true },
      })

      gsap.to(steps, {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: "power2.out",
        scrollTrigger: { trigger: list ?? section, start: "top 78%", once: true },
      })

      if (list && progress) {
        const markActive = () => {
          const center = window.innerHeight * 0.55
          for (const step of steps) {
            if (step.getAttribute("data-active") === "true") continue
            const node = step.querySelector<HTMLElement>(".process-node") ?? step
            const rect = node.getBoundingClientRect()
            if (rect.top + rect.height / 2 <= center) {
              step.setAttribute("data-active", "true")
            }
          }
        }

        gsap.to(progress, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: list,
            start: "top 55%",
            end: "bottom 55%",
            scrub: 0.3,
            onUpdate: markActive,
            onRefresh: markActive,
          },
        })

        markActive()
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      ref={sectionRef}
      id="process"
      className="section-pad scroll-mt-20 bg-muted/30"
      aria-labelledby="process-title"
    >
      <div className="container">
        <header className="mx-auto mb-14 max-w-2xl text-center sm:mb-16">
          <Badge data-process-heading className="mb-4">
            Proses Kerja
          </Badge>
          <h2
            id="process-title"
            data-process-heading
            className="mb-4 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Dari Ide Hingga Online
          </h2>
          <p data-process-heading className="text-base text-muted-foreground sm:text-lg">
            Proses transparan, dua putaran revisi desain, dan estimasi timeline yang disepakati sebelum mulai.
          </p>
        </header>

        <div className="relative mx-auto max-w-4xl">
          {/* Rail: left on mobile, centered on desktop */}
          <div
            className="absolute bottom-4 left-5 top-4 w-px bg-border md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          >
            <span
              data-process-progress
              className="process-progress block h-full w-full bg-primary"
            />
          </div>

          <ol data-process-list className="space-y-5 md:space-y-8">
            {processSteps.map((step, index) => {
              const Icon = iconMap[step.icon] ?? MessageSquare
              const alignRight = index % 2 === 1

              return (
                <li
                  key={step.id}
                  data-process-step
                  className="relative pl-16 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-6 md:pl-0"
                >
                  {/* Step number */}
                  <span
                    className="process-node absolute left-0 top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border-4 border-background bg-primary font-heading text-sm font-bold text-on-primary shadow-md md:static md:col-start-2 md:row-start-1 md:h-12 md:w-12 md:text-base"
                    aria-hidden="true"
                  >
                    {step.id}
                  </span>

                  <Card
                    className={cn(
                      "process-card w-full p-5 sm:p-6 md:p-7",
                      alignRight ? "md:col-start-3" : "md:col-start-1"
                    )}
                  >
                    <div className="mb-3 flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[0.65rem] font-bold uppercase tracking-wider text-primary">
                          Langkah 0{step.id}
                        </span>
                        <h3 className="font-heading text-lg font-bold leading-tight text-foreground">
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{step.description}</p>

                    <ul className="space-y-2 border-t border-border pt-3.5">
                      {step.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2 text-xs leading-snug text-foreground">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
