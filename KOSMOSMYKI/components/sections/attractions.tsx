import Image from "next/image"
import {
  Orbit,
  CircleDot,
  Zap,
  Palette,
  Coffee,
  Sparkles,
} from "lucide-react"

const attractions = [
  {
    icon: Orbit,
    title: "Kosmiczne strefy zabawy",
    description:
      "Wielopoziomowe struktury do wspinania, tunele i labirynty w kosmicznej scenerii.",
    color: "text-turquoise",
    bg: "bg-turquoise/10",
  },
  {
    icon: CircleDot,
    title: "Baseny z kulkami",
    description:
      "G\u0142\u0119bokie baseny pe\u0142ne kolorowych kulek \u2014 ulubiona atrakcja ka\u017Cdego ma\u0142ego astronauty.",
    color: "text-orange",
    bg: "bg-orange/10",
  },
  {
    icon: Zap,
    title: "Zje\u017Cd\u017Calnie",
    description:
      "Ekscytuj\u0105ce zje\u017Cd\u017Calnie r\u00F3\u017Cnych wielko\u015Bci, dostosowane do ka\u017Cdego wieku.",
    color: "text-softpurple",
    bg: "bg-softpurple/10",
  },
  {
    icon: Sparkles,
    title: "Animacje tematyczne",
    description:
      "Profesjonalni animatorzy prowadz\u0105 kosmiczne gry, zabawy i konkursy.",
    color: "text-turquoise",
    bg: "bg-turquoise/10",
  },
  {
    icon: Coffee,
    title: "Strefa relaksu dla rodzic\u00F3w",
    description:
      "Komfortowa kawiarnia z widokiem na sal\u0119 zabaw. Odpoczynek gwarantowany.",
    color: "text-orange",
    bg: "bg-orange/10",
  },
  {
    icon: Palette,
    title: "Zabawa rozwijaj\u0105ca wyobra\u017Ani\u0119",
    description:
      "K\u0105ciki kreatywne, warsztaty plastyczne i interaktywne gry edukacyjne.",
    color: "text-softpurple",
    bg: "bg-softpurple/10",
  },
]

export function AttractionsSection() {
  return (
    <section id="atrakcje" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange/20 bg-orange/10 px-4 py-1.5">
            <Sparkles className="h-4 w-4 text-orange" />
            <span className="text-sm font-medium text-orange">
              Atrakcje
            </span>
          </div>
          <h2 className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">
              Odkryj nasz{" "}
              <span className="text-orange">kosmiczny</span> plac zabaw
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-foreground/60">
            Ka&#380;da strefa to nowe do&#347;wiadczenie. Bezpieczna zabawa
            po&#322;&#261;czona z kreatywno&#347;ci&#261; i niezapomnian&#261;
            przygod&#261;.
          </p>
        </div>

        {/* Image + Grid */}
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
          {/* Featured Image */}
          <div className="relative lg:w-5/12">
            <div className="overflow-hidden rounded-3xl">
              <Image
                src="/images/attractions-space.jpg"
                alt="Kosmiczne atrakcje w Kosmosmyki"
                width={600}
                height={800}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -right-4 -bottom-4 flex items-center gap-2 rounded-2xl border border-border/20 bg-card/90 px-5 py-3 shadow-xl backdrop-blur-sm">
              <Sparkles className="h-5 w-5 text-turquoise" />
              <span className="font-[var(--font-display)] text-sm font-bold text-foreground">
                6+ stref zabawy
              </span>
            </div>
          </div>

          {/* Attractions Grid */}
          <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
            {attractions.map((a) => (
              <div
                key={a.title}
                className="group overflow-hidden rounded-2xl border border-border/20 bg-card/50 p-5 backdrop-blur-sm transition-all hover:border-border/40 hover:bg-card/70"
              >
                <div
                  className={`mb-3 flex h-11 w-11 items-center justify-center rounded-xl ${a.bg}`}
                >
                  <a.icon className={`h-5 w-5 ${a.color}`} />
                </div>
                <h3 className="font-[var(--font-display)] text-lg font-bold text-foreground">
                  {a.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground/60">
                  {a.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
