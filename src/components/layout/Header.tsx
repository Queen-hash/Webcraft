"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, Sun, Moon, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { useTheme } from "@/hooks/useTheme"
import { useReducedMotion } from "@/hooks/useReducedMotion"

const navItems = [
  { href: "#about", label: "Tentang" },
  { href: "#services", label: "Layanan" },
  { href: "#process", label: "Proses" },
  { href: "#portfolio", label: "Contoh Website" },
  { href: "#commitments", label: "Komitmen" },
  { href: "#faq", label: "FAQ" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [theme, toggleTheme] = useTheme()
  const reducedMotion = useReducedMotion()
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (pathname !== "/") return

    const sectionIds = navItems.map((item) => item.href.slice(1))
    const handleScroll = () => {
      let current = ""
      for (const id of sectionIds) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= 200) current = `#${id}`
      }
      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [pathname])

  const onSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    setMobileMenuOpen(false)
    if (pathname !== "/") return
    const el = document.querySelector(hash)
    if (!el) return
    e.preventDefault()
    el.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    })
    history.replaceState(null, "", hash)
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        isScrolled
          ? "border-b border-border bg-background/90 backdrop-blur-md supports-backdrop-filter:bg-background/75"
          : "bg-transparent"
      )}
    >
      <nav className="container" aria-label="Navigasi utama">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 font-heading text-lg font-extrabold tracking-tight text-foreground"
            aria-label="WebCraft, beranda"
          >
            <Image
              src="/images/logo-mark-light.png"
              alt=""
              width={313}
              height={360}
              className="h-9 w-auto shrink-0 dark:hidden"
            />
            <Image
              src="/images/logo-mark-dark.png"
              alt=""
              width={313}
              height={360}
              className="hidden h-9 w-auto shrink-0 dark:block"
            />
            WebCraft
          </Link>

          <div className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => {
              const isActive = pathname === "/" && activeSection === item.href

              return (
                <Link
                  key={item.href}
                  href={`/${item.href}`}
                  onClick={(e) => onSectionClick(e, item.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-foreground",
                    isActive
                      ? "text-foreground underline decoration-primary/40 underline-offset-8"
                      : "text-muted-foreground"
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={(event) => toggleTheme(event.currentTarget)}
              aria-label={theme === "light" ? "Aktifkan mode gelap" : "Aktifkan mode terang"}
            >
              {theme === "light" ? (
                <Moon className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Sun className="h-5 w-5" aria-hidden="true" />
              )}
            </Button>

            {pathname !== "/order" ? (
              <Button asChild size="lg" className="hidden lg:inline-flex">
                <Link href="/order">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Minta Penawaran
                </Link>
              </Button>
            ) : null}

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg transition-colors hover:bg-muted lg:hidden"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>

      <Dialog open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <DialogContent className="max-w-sm p-0">
          <div className="border-b border-border px-6 py-4">
            <DialogTitle className="font-heading text-lg font-bold">Menu</DialogTitle>
            <DialogDescription className="sr-only">
              Pilih halaman yang ingin dibuka.
            </DialogDescription>
          </div>
          <nav className="flex flex-col gap-1 p-4" aria-label="Menu mobile">
            {navItems.map((item) => {
              const isActive = pathname === "/" && activeSection === item.href

              return (
                <Link
                  key={item.href}
                  href={`/${item.href}`}
                  onClick={(e) => onSectionClick(e, item.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "w-full rounded-lg px-4 py-3 text-left font-medium transition-colors hover:bg-muted",
                    isActive ? "bg-muted text-primary" : "text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
            {pathname !== "/order" ? (
              <div className="mt-3 flex flex-col gap-3 border-t border-border pt-4">
                <Button asChild size="lg" className="w-full">
                  <Link href="/order" onClick={() => setMobileMenuOpen(false)}>
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    Minta Penawaran
                  </Link>
                </Button>
              </div>
            ) : null}
          </nav>
        </DialogContent>
      </Dialog>
    </header>
  )
}
