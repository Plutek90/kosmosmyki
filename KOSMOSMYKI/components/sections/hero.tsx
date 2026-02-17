import { Button } from "@/components/ui/button"
import { Shield, Sparkles, Users } from "lucide-react"
import Image from "next/image"

const trustBadges = [
  { icon: Shield, label: "Bezpieczna zabawa" },
  { icon: Sparkles, label: "Premium organizacja" },
  { icon: Users, label: "Opieka animator\u00F3w" },
]

export function HeroSection() {
  return (
    <section
      id="start"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-space.jpg"
          alt="Kosmiczny plac zabaw Kosmosmyki"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/60 to-navy" />
      </div>

      {/* Floating decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float absolute top-[15%] left-[10%] h-3 w-3 rounded-full bg-turquoise/40" />
        <div className="animate-float-slow absolute top-[25%] right-[15%] h-4 w-4 rounded-full bg-orange/30" />
        <div className="animate-twinkle absolute top-[40%] left-[80%] h-2 w-2 rounded-full bg-softpurple/50" />
        <div className="animate-float absolute bottom-[30%] left-[20%] h-2 w-2 rounded-full bg-turquoise/30" />
        <div className="animate-twinkle absolute top-[20%] left-[60%] h-1.5 w-1.5 rounded-full bg-foreground/30" />
        <div className="animate-float-slow absolute bottom-[40%] right-[25%] h-3 w-3 rounded-full bg-orange/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-4 pt-24 pb-16 text-center lg:px-8">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-turquoise/20 bg-turquoise/10 px-4 py-1.5">
          <Sparkles className="h-4 w-4 text-turquoise" />
          <span className="text-sm font-medium text-turquoise">
            Kosmiczna przygoda czeka!
          </span>
        </div>

        <h1 className="max-w-4xl font-[var(--font-display)] text-4xl leading-tight font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          <span className="text-balance">
            Kosmiczne urodziny, kt&oacute;re dzieci{" "}
            <span className="text-turquoise">zapami&#281;taj&#261; na lata</span>
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-foreground/70 md:text-xl">
          Bezpieczna zabawa, magiczna atmosfera i rado&#347;&#263; dzieci &mdash;
          to wszystko w jednym kosmicznym miejscu. Rodzice odpoczywaj&#261;,
          dzieci prze&#380;ywaj&#261; przygod&#281; &#380;ycia.
        </p>

        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="animate-pulse-glow rounded-full bg-turquoise px-8 py-6 text-base font-bold text-primary-foreground shadow-xl shadow-turquoise/20 transition-all hover:bg-turquoise/90"
          >
            <a href="#rezerwacja">Zarezerwuj urodziny online</a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full border-foreground/20 bg-foreground/5 px-8 py-6 text-base font-semibold text-foreground backdrop-blur-sm transition-all hover:bg-foreground/10 hover:text-foreground"
          >
            <a href="#cennik">Zobacz pakiety</a>
          </Button>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 md:gap-10">
          {trustBadges.map((badge) => (
            <div
              key={badge.label}
              className="flex items-center gap-2.5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-turquoise/10">
                <badge.icon className="h-5 w-5 text-turquoise" />
              </div>
              <span className="text-sm font-medium text-foreground/70">
                {badge.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
