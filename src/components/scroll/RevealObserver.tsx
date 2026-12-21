"use client"

import { useEffect, useRef } from "react"

const SELECTOR = "[data-scroll-reveal], [data-reveal-line]"

export function RevealObserver() {
  const markerRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const root = markerRef.current?.closest<HTMLElement>("[data-reveal-root]")
    if (!root) return

    const targets = Array.from(root.querySelectorAll<HTMLElement>(SELECTOR)).filter(
      (target) => target.getAttribute("data-visible") !== "true"
    )
    if (targets.length === 0) return

    const reveal = (target: Element) => target.setAttribute("data-visible", "true")

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      for (const target of targets) reveal(target)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          reveal(entry.target)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -8% 0px" }
    )

    for (const target of targets) observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return <span ref={markerRef} hidden aria-hidden="true" />
}
