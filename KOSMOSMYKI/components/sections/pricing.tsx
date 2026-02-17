import { Button } from "@/components/ui/button"
import { Check, Rocket, Star, Zap } from "lucide-react"

const packages = [
  {
    name: "RAKIETA",
    subtitle: "Podstawowy premium",
    price: "799",
    icon: Rocket,
    popular: false,
    accent: "turquoise",
    features: [
      "2 godziny zabawy",
      "Do 10 dzieci",
      "1 animator",
      "Podstawowe dekoracje kosmiczne",
      "Dedykowany stolik urodzinowy",
      "Zaproszenia do wydrukowania",
      "Sprz\u0105tanie po imprezie",
    ],
  },
  {
    name: "GALAKTYKA",
    subtitle: "Najcz\u0119\u015Bciej wybierany",
    price: "1 199",
    icon: Star,
    popular: true,
    accent: "orange",
    features: [
      "3 godziny zabawy",
      "Do 15 dzieci",
      "2 animator\u00F3w",
      "Pe\u0142ne dekoracje kosmiczne",
      "Wy\u0142\u0105czna strefa urodzinowa",
      "DJ & o\u015Bwietlenie imprezowe",
      "Kosmiczny tort (do wyboru)",
      "Upominki dla go\u015Bci",
      "Fotorelacja z imprezy",
    ],
  },
  {
    name: "SUPERNOVA",
    subtitle: "Top premium",
    price: "1 699",
    icon: Zap,
    popular: false,
    accent: "softpurple",
    features: [
      "4 godziny zabawy",
      "Do 20 dzieci",
      "3 animator\u00F3w",
      "Luksusowe dekoracje tematyczne",
      "Prywatna strefa VIP",
      "DJ, \u015Bwiat\u0142a i efekty specjalne",
      "Premium tort + s\u0142odki st&oacute;\u0142",
      "Upominki premium dla go\u015Bci",
      "Profesjonalna fotorelacja",
      "Pocz\u0119stunek dla rodzic&oacute;w",
      "Koordynator dedykowany",
    ],
  },
]

export function PricingSection() {
  return (
    <section id="cennik" className="stars-bg relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-softpurple/20 bg-softpurple/10 px-4 py-1.5">
            <Star className="h-4 w-4 text-softpurple" />
            <span className="text-sm font-medium text-softpurple">
              Cennik
            </span>
          </div>
          <h2 className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">
              Wybierz idealny{" "}
              <span className="text-softpurple">pakiet</span> urodzinowy
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-foreground/60">
            Ka&#380;dy pakiet to kompletna organizacja &mdash; Ty nie musisz
            martwi&#263; si&#281; o nic.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {packages.map((pkg) => {
            const accentColor =
              pkg.accent === "turquoise"
                ? "turquoise"
                : pkg.accent === "orange"
                  ? "orange"
                  : "softpurple"
            return (
              <div
                key={pkg.name}
                className={`relative flex flex-col overflow-hidden rounded-3xl border p-6 backdrop-blur-sm transition-all lg:p-8 ${
                  pkg.popular
                    ? `border-${accentColor}/40 bg-${accentColor}/5 shadow-xl shadow-${accentColor}/10`
                    : "border-border/20 bg-card/50"
                }`}
              >
                {pkg.popular && (
                  <div
                    className={`absolute top-0 right-0 rounded-bl-2xl bg-${accentColor} px-4 py-1.5`}
                  >
                    <span className="text-xs font-bold text-primary-foreground">
                      NAJPOPULARNIEJSZY
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <div
                    className={`mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-${accentColor}/15`}
                  >
                    <pkg.icon className={`h-6 w-6 text-${accentColor}`} />
                  </div>
                  <h3 className="font-[var(--font-display)] text-2xl font-bold text-foreground">
                    {pkg.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-foreground/50">
                    {pkg.subtitle}
                  </p>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="font-[var(--font-display)] text-4xl font-extrabold text-foreground">
                      {pkg.price}
                    </span>
                    <span className="text-lg text-foreground/50">z&#322;</span>
                  </div>
                </div>

                <ul className="mb-8 flex flex-1 flex-col gap-2.5">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <div
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-${accentColor}/15`}
                      >
                        <Check
                          className={`h-3 w-3 text-${accentColor}`}
                        />
                      </div>
                      <span
                        className="text-sm text-foreground/70"
                        dangerouslySetInnerHTML={{ __html: feature }}
                      />
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  size="lg"
                  className={`w-full rounded-full font-bold transition-all ${
                    pkg.popular
                      ? `bg-${accentColor} text-primary-foreground shadow-lg shadow-${accentColor}/25 hover:bg-${accentColor}/90`
                      : `border border-${accentColor}/30 bg-${accentColor}/10 text-${accentColor} hover:bg-${accentColor}/20`
                  }`}
                >
                  <a href="#rezerwacja">Rezerwuj pakiet</a>
                </Button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
