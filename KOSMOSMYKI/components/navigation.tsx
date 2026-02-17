"use client"

import { useState, useEffect } from "react"
import { Menu, X, Rocket } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { href: "#start", label: "Start" },
  { href: "#atrakcje", label: "Atrakcje" },
  { href: "#urodziny", label: "Urodziny" },
  { href: "#cennik", label: "Cennik" },
  { href: "#galeria", label: "Galeria" },
  { href: "#kontakt", label: "Kontakt" },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-navy/90 shadow-lg shadow-navy/50 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        {/* Logo */}
        <a href="#start" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-turquoise/20">
            <Rocket className="h-5 w-5 text-turquoise" />
          </div>
          <span className="font-[var(--font-display)] text-xl font-bold tracking-tight text-foreground">
            Kosmosmyki
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-foreground/5 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button
            asChild
            className="rounded-full bg-turquoise px-6 font-semibold text-primary-foreground shadow-lg shadow-turquoise/25 transition-all hover:bg-turquoise/90 hover:shadow-turquoise/40"
          >
            <a href="#rezerwacja">Zarezerwuj urodziny</a>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-foreground/10 md:hidden"
          aria-label={isMobileOpen ? "Zamknij menu" : "Otworz menu"}
        >
          {isMobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="border-t border-border/30 bg-navy/95 backdrop-blur-lg md:hidden">
          <div className="flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileOpen(false)}
                className="rounded-lg px-4 py-3 text-base font-medium text-foreground/80 transition-colors hover:bg-foreground/5 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <Button
              asChild
              className="mt-2 rounded-full bg-turquoise font-semibold text-primary-foreground shadow-lg shadow-turquoise/25"
            >
              <a
                href="#rezerwacja"
                onClick={() => setIsMobileOpen(false)}
              >
                Zarezerwuj urodziny
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
