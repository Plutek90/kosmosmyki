import { Gift, Sparkles, Coffee, ShieldCheck, Camera } from "lucide-react"

const benefits = [
  {
    icon: Gift,
    label: "Urodziny od A do Z",
    color: "text-turquoise",
    bg: "bg-turquoise/10",
  },
  {
    icon: Sparkles,
    label: "Kosmiczne animacje",
    color: "text-orange",
    bg: "bg-orange/10",
  },
  {
    icon: Coffee,
    label: "Strefa dla rodzic\u00F3w",
    color: "text-softpurple",
    bg: "bg-softpurple/10",
  },
  {
    icon: ShieldCheck,
    label: "Bezpiecze\u0144stwo i higiena",
    color: "text-turquoise",
    bg: "bg-turquoise/10",
  },
  {
    icon: Camera,
    label: "Najlepsze wspomnienia",
    color: "text-orange",
    bg: "bg-orange/10",
  },
]

export function BenefitsSection() {
  return (
    <section className="relative border-t border-border/20 bg-navy-light/50 py-8">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
          {benefits.map((b) => (
            <div key={b.label} className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${b.bg}`}
              >
                <b.icon className={`h-5 w-5 ${b.color}`} />
              </div>
              <span className="text-sm font-semibold text-foreground/80">
                {b.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
