import { Star, Quote } from "lucide-react"

const reviews = [
  {
    name: "Marta K.",
    child: "mama 5-letniej Zosi",
    rating: 5,
    text: "Absolutnie wspania\u0142e miejsce! Zosia m\u00F3wi o swoich urodzinach w Kosmosmyki do dzi\u015B. Organizacja perfekcyjna, animator\u00F3w ogarni\u0119ci, a my jako rodzice moglimy po prostu si\u0119 cieszy\u0107.",
  },
  {
    name: "Tomek W.",
    child: "tata 7-letniego Kuby",
    rating: 5,
    text: "Szuka\u0142em czego\u015B premium i bezpiecznego. Kosmosmyki przerós\u0142o nasze oczekiwania. Kuba by\u0142 zachwycony, a ja spokojny o bezpiecze\u0144stwo. Polecam ka\u017Cdemu rodzicowi!",
  },
  {
    name: "Agnieszka L.",
    child: "mama 4-letniej Hani",
    rating: 5,
    text: "Ju\u017C trzecie urodziny organizujemy w Kosmosmyki i za ka\u017Cdym razem jest lepiej! Dekoracje kosmiczne s\u0105 przepi\u0119kne, dzieci szalej\u0105 z rado\u015Bci. Najlepsza sala zabaw w mie\u015Bcie.",
  },
  {
    name: "Pawe\u0142 M.",
    child: "tata 6-letniego Franka",
    rating: 5,
    text: "Strefa dla rodzic\u00F3w to strza\u0142 w dziesi\u0105tk\u0119. Dobra kawa, wygodne fotele i widok na sal\u0119 zabaw. Franek bawi\u0142 si\u0119 3 godziny non-stop. Wracamy!",
  },
  {
    name: "Karolina S.",
    child: "mama 8-letniej Oli",
    rating: 5,
    text: "Ola chcia\u0142a kosmiczne urodziny i Kosmosmyki spe\u0142ni\u0142o jej marzenie. Profesjonalny animator, pi\u0119kne dekoracje, torty pyszne. Wszystkie dzieci by\u0142y zachwycone!",
  },
  {
    name: "Micha\u0142 R.",
    child: "tata 5-letniej Lenki",
    rating: 5,
    text: "Czystos\u0107 i higiena na najwy\u017Cszym poziomie. Wida\u0107, \u017Ce w\u0142a\u015Bciciele naprawd\u0119 dbaj\u0105 o bezpiecze\u0144stwo dzieci. Lenka prosi o kolejne urodziny tutaj!",
  },
]

export function TestimonialsSection() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-turquoise/20 bg-turquoise/10 px-4 py-1.5">
            <Star className="h-4 w-4 text-turquoise" />
            <span className="text-sm font-medium text-turquoise">
              Opinie
            </span>
          </div>
          <h2 className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">
              Rodzice{" "}
              <span className="text-turquoise">nam ufaj&#261;</span>
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-foreground/60">
            Ponad 500 rodzin zaufa&#322;o nam organizacj&#281; urodzin.
            Zobacz, co m&oacute;wi&#261;.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="flex flex-col rounded-2xl border border-border/20 bg-card/50 p-6 backdrop-blur-sm transition-all hover:border-border/40 hover:bg-card/70"
            >
              <Quote className="mb-3 h-6 w-6 text-turquoise/40" />
              <p className="flex-1 text-base leading-relaxed text-foreground/70">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-border/20 pt-4">
                <div>
                  <p className="font-[var(--font-display)] font-bold text-foreground">
                    {review.name}
                  </p>
                  <p className="text-xs text-foreground/50">{review.child}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-orange text-orange"
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
