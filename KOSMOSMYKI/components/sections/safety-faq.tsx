import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { ShieldCheck, Sparkles } from "lucide-react"

const safetyPoints = [
  "Certyfikowane i atestowane urz\u0105dzenia zabawowe",
  "Regularna dezynfekcja wszystkich powierzchni",
  "Mi\u0119kkie pod\u0142ogi amortyzuj\u0105ce upadki",
  "Sta\u0142y nadz\u00F3r wykwalifikowanego personelu",
  "Monitoring ca\u0142ej sali zabaw",
  "Apteczka pierwszej pomocy i przeszkolony personel",
]

const faqItems = [
  {
    q: "Dla jakiej grupy wiekowej jest plac zabaw?",
    a: "Kosmosmyki jest przeznaczone dla dzieci w wieku od 1 do 12 lat. Posiadamy strefy dostosowane do r\u00F3\u017Cnych grup wiekowych, aby ka\u017Cde dziecko bawi\u0142o si\u0119 bezpiecznie.",
  },
  {
    q: "Jak zarezerwowa\u0107 urodziny?",
    a: "Wystarczy wype\u0142ni\u0107 formularz rezerwacji na naszej stronie lub zadzwoni\u0107 do nas. Potwierdzimy dost\u0119pno\u015B\u0107 terminu w ci\u0105gu 24 godzin.",
  },
  {
    q: "Co przynie\u015B\u0107 na urodziny?",
    a: "W zasadzie nic! My zapewniamy wszystko \u2014 dekoracje, tort, animator\u00F3w i organizacj\u0119. Wy musicie przyj\u015B\u0107 z dobr\u0105 energi\u0105.",
  },
  {
    q: "Jakie s\u0105 zasady higieny?",
    a: "Wszystkie urz\u0105dzenia s\u0105 dezynfekowane po ka\u017Cdej sesji. Wymagamy czystych skarpetek na sali zabaw. Zapewniamy \u015Brodki do dezynfekcji r\u0105k.",
  },
  {
    q: "Czy mo\u017Cna anulowa\u0107 lub zmieni\u0107 termin?",
    a: "Tak, bezp\u0142atna zmiana terminu jest mo\u017Cliwa do 7 dni przed imprez\u0105. Anulowanie do 14 dni przed \u2014 pe\u0142ny zwrot zaliczki.",
  },
  {
    q: "Czy rodzice mog\u0105 zosta\u0107 na sali?",
    a: "Oczywi\u015Bcie! Mamy komfortow\u0105 stref\u0119 dla rodzic\u00F3w z kawiarni\u0105, wygodnymi fotelami i pe\u0142nym widokiem na sal\u0119 zabaw.",
  },
]

export function SafetyFaqSection() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col gap-16 lg:flex-row lg:gap-20">
          {/* Safety */}
          <div className="flex-1">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-turquoise/20 bg-turquoise/10 px-4 py-1.5">
              <ShieldCheck className="h-4 w-4 text-turquoise" />
              <span className="text-sm font-medium text-turquoise">
                Bezpiecze\u0144stwo
              </span>
            </div>
            <h2 className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              <span className="text-balance">
                Bezpiecze\u0144stwo i{" "}
                <span className="text-turquoise">komfort</span>
              </span>
            </h2>
            <p className="mt-4 max-w-xl text-pretty text-lg text-foreground/60">
              Bezpiecze\u0144stwo Twojego dziecka jest naszym priorytetem
              numer jeden.
            </p>

            <ul className="mt-8 flex flex-col gap-3">
              {safetyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-turquoise/15">
                    <ShieldCheck className="h-3.5 w-3.5 text-turquoise" />
                  </div>
                  <span className="text-base text-foreground/80">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* FAQ */}
          <div className="flex-1">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-softpurple/20 bg-softpurple/10 px-4 py-1.5">
              <Sparkles className="h-4 w-4 text-softpurple" />
              <span className="text-sm font-medium text-softpurple">
                FAQ
              </span>
            </div>
            <h2 className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              <span className="text-balance">
                Najcz\u0119\u015Bciej zadawane{" "}
                <span className="text-softpurple">pytania</span>
              </span>
            </h2>

            <Accordion type="single" collapsible className="mt-8">
              {faqItems.map((item, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-border/20"
                >
                  <AccordionTrigger className="text-left font-[var(--font-display)] text-base font-bold text-foreground hover:text-turquoise hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed text-foreground/60">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}
