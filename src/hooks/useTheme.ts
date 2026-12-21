"use client"

import { useTheme as useNextTheme } from "next-themes"
import { flushSync } from "react-dom"
import { useSyncExternalStore } from "react"
import { runThemeTransition, type ThemeTransitionOrigin } from "@/lib/theme-transition"

function subscribe() {
  return () => undefined
}

function getClientSnapshot() {
  return true
}

function getServerSnapshot() {
  return false
}

const noopToggle: (origin?: ThemeTransitionOrigin) => void = () => {}

export function useTheme() {
  const { resolvedTheme, setTheme } = useNextTheme()
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot)

  if (!mounted) {
    return ["light", noopToggle] as const
  }

  const theme = resolvedTheme ?? "light"

  const toggleTheme = (origin?: ThemeTransitionOrigin) => {
    const next = theme === "dark" ? "light" : "dark"

    runThemeTransition(origin, () => {
      flushSync(() => setTheme(next))

      // next-themes menerapkan class lewat effect; pasang lebih dulu supaya
      // snapshot tema baru sudah memakai warna tujuan.
      const root = document.documentElement
      root.classList.remove("light", "dark")
      root.classList.add(next)
      root.style.colorScheme = next
    })
  }

  return [theme, toggleTheme] as const
}
