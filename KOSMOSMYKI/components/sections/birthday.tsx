import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  PartyPopper,
  Check,
  Cake,
  Music,
  Camera,
  Gift,
  Star,
} from "lucide-react"

const includes = [
  "Dekoracje tematyczne w kosmicznym stylu",
  "Profesjonalny animator przez ca\u0142\u0105 imprez\u0119",
  "Zaproszenia dla go\u015Bci do wydrukowania",
  "Dedykowany stolik urodzinowy",
  "Wy\u0142\u0105czna strefa na imprez\u0119",
  "Muzyka i o\u015Bwietlenie imprezowe",
  "Koordynacja od pocz\u0105tku do ko\u0144ca",
  "Sprz\u0105tanie po imprezie \u2014 zero stresu",
]

const highlights = [
  { icon: Cake, label: "Tort kosmiczny", color: "text-turquoise" },
  { icon: Music, label: "DJ & muzyka", color: "text-orange" },
  { icon: Camera, label: "Fotorelacja", color: "text-softpurple" },
  { icon: Gift, label: "Upominki", color: "text-turquoise" },
]

export function BirthdaySection() {
  return (
    <section
      id="urodziny"
      className="relative overflow-hidden py-20 md:py-28"
    >
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-turquoise/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange/20 bg-orange/10 px-4 py-1.5">
            <PartyPopper className="h-4 w-4 text-orange" />
            <span className="text-sm font-medium text-orange">
              Urodziny
            </span>
          </div>
          <h2 className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">
              Niezapomniane urodziny{" "}
              <span className="text-orange">w kosmosie</span>
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-foreground/60">
            Zr&oacute;b swojemu dziecku najpi&#281;kniejszy prezent. My
            zajmiemy si&#281; wszystkim &mdash; Ty ciesz si&#281;
            chwil&#261;.
          </p>
        </div>

        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Left - Content */}
          <div className="flex-1">
            <h3 className="font-[var(--font-display)] text-2xl font-bold text-foreground">
              Co zawiera organizacja urodzin?
            </h3>

            <ul className="mt-6 flex flex-col gap-3">
              {includes.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-turquoise/15">
                    <Check className="h-3.5 w-3.5 text-turquoise" />
                  </div>
                  <span className="text-base text-foreground/80">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* Highlight icons */}
            <div className="mt-8 flex flex-wrap gap-4">
              {highlights.map((h) => (
                <div
                  key={h.label}
                  className="flex items-center gap-2 rounded-xl border border-border/20 bg-card/50 px-4 py-2.5"
                >
                  <h.icon className={`h-4 w-4 ${h.color}`} />
                  <span className="text-sm font-medium text-foreground/70">
                    {h.label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-turquoise px-8 font-bold text-primary-foreground shadow-lg shadow-turquoise/20 transition-all hover:bg-turquoise/90"
              >
                <a href="#rezerwacja">Zarezerwuj urodziny online</a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full border-foreground/20 bg-foreground/5 font-semibold text-foreground hover:bg-foreground/10 hover:text-foreground"
              >
                <a href="#cennik">Sprawdz wolne terminy</a>
              </Button>
            </div>
          </div>

          {/* Right - Image */}
          <div className="relative lg:w-5/12">
            <div className="overflow-hidden rounded-3xl">
              <Image
                src="/images/birthday-party.jpg"
                alt="Kosmiczne urodziny w Kosmosmyki"
                width={600}
                height={500}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 flex items-center gap-2 rounded-2xl border border-border/20 bg-card/90 px-5 py-3 shadow-xl backdrop-blur-sm">
              <Star className="h-5 w-5 text-orange" />
              <span className="font-[var(--font-display)] text-sm font-bold text-foreground">
                4.9 / 5 ocena rodzic&oacute;w
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
