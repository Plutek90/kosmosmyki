import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from "lucide-react"

const contactInfo = [
  {
    icon: Phone,
    label: "Telefon",
    value: "+48 123 456 789",
    href: "tel:+48123456789",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "kontakt@kosmosmyki.pl",
    href: "mailto:kontakt@kosmosmyki.pl",
  },
  {
    icon: MapPin,
    label: "Adres",
    value: "ul. Kosmiczna 42, 00-001 Warszawa",
    href: "#",
  },
  {
    icon: Clock,
    label: "Godziny otwarcia",
    value: "Pon\u2013Pt: 10:00\u201320:00 | Sob\u2013Nd: 9:00\u201321:00",
    href: undefined,
  },
]

export function ContactSection() {
  return (
    <section id="kontakt" className="stars-bg relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-turquoise/20 bg-turquoise/10 px-4 py-1.5">
            <Mail className="h-4 w-4 text-turquoise" />
            <span className="text-sm font-medium text-turquoise">
              Kontakt
            </span>
          </div>
          <h2 className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">
              Skontaktuj si&#281;{" "}
              <span className="text-turquoise">z nami</span>
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-foreground/60">
            Napisz do nas &mdash; pomo&#380;emy dobra&#263; idealny pakiet
            i odpowiemy na ka&#380;de pytanie.
          </p>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
          {/* Contact Info Cards */}
          <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
            {contactInfo.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 rounded-2xl border border-border/20 bg-card/50 p-5 backdrop-blur-sm"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-turquoise/10">
                  <item.icon className="h-5 w-5 text-turquoise" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground/50">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-0.5 text-base font-semibold text-foreground transition-colors hover:text-turquoise"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-base font-semibold text-foreground">
                      {item.value}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Map Placeholder */}
          <div className="flex-1 overflow-hidden rounded-3xl border border-border/20 bg-card/50 backdrop-blur-sm">
            <div className="flex h-full min-h-[300px] flex-col items-center justify-center p-8 text-center">
              <MapPin className="mb-4 h-10 w-10 text-turquoise/40" />
              <p className="font-[var(--font-display)] text-lg font-bold text-foreground">
                ul. Kosmiczna 42
              </p>
              <p className="text-foreground/50">00-001 Warszawa</p>
              <div className="mt-6 flex gap-4">
                <a
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-turquoise/10 text-turquoise transition-colors hover:bg-turquoise/20"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-turquoise/10 text-turquoise transition-colors hover:bg-turquoise/20"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
