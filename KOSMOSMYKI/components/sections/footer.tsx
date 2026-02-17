import { Rocket } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border/20 bg-navy-light/50 py-10">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-turquoise/20">
              <Rocket className="h-4 w-4 text-turquoise" />
            </div>
            <span className="font-[var(--font-display)] text-lg font-bold text-foreground">
              Kosmosmyki
            </span>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6">
            <a
              href="#start"
              className="text-sm text-foreground/50 transition-colors hover:text-foreground"
            >
              Start
            </a>
            <a
              href="#atrakcje"
              className="text-sm text-foreground/50 transition-colors hover:text-foreground"
            >
              Atrakcje
            </a>
            <a
              href="#urodziny"
              className="text-sm text-foreground/50 transition-colors hover:text-foreground"
            >
              Urodziny
            </a>
            <a
              href="#cennik"
              className="text-sm text-foreground/50 transition-colors hover:text-foreground"
            >
              Cennik
            </a>
            <a
              href="#galeria"
              className="text-sm text-foreground/50 transition-colors hover:text-foreground"
            >
              Galeria
            </a>
            <a
              href="#kontakt"
              className="text-sm text-foreground/50 transition-colors hover:text-foreground"
            >
              Kontakt
            </a>
          </nav>

          {/* Copyright */}
          <p className="text-sm text-foreground/40">
            &copy; 2026 Kosmosmyki. Wszelkie prawa zastrze&#380;one.
          </p>
        </div>
      </div>
    </footer>
  )
}
