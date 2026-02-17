"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CalendarDays, Send, CheckCircle, ArrowRight } from "lucide-react"

const steps = [
  {
    num: "01",
    title: "Wybierz termin",
    desc: "Sprawd\u017A dost\u0119pno\u015B\u0107 i wybierz idealn\u0105 dat\u0119.",
  },
  {
    num: "02",
    title: "Wybierz pakiet",
    desc: "Dopasuj pakiet do potrzeb Twojego dziecka.",
  },
  {
    num: "03",
    title: "Potwierd\u017A rezerwacj\u0119",
    desc: "Otrzymasz automatyczne potwierdzenie e-mail.",
  },
]

export function BookingSection() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section
      id="rezerwacja"
      className="relative overflow-hidden py-20 md:py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-turquoise/5 blur-3xl" />
        <div className="absolute right-1/4 bottom-0 h-[400px] w-[400px] rounded-full bg-orange/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-turquoise/20 bg-turquoise/10 px-4 py-1.5">
            <CalendarDays className="h-4 w-4 text-turquoise" />
            <span className="text-sm font-medium text-turquoise">
              Rezerwacja online
            </span>
          </div>
          <h2 className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">
              Zarezerwuj{" "}
              <span className="text-turquoise">kosmiczne urodziny</span>
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-foreground/60">
            Wybierz termin, wybierz pakiet, potwierd&#378; rezerwacj&#281;
            &mdash; to takie proste!
          </p>
        </div>

        {/* Steps */}
        <div className="mb-16 flex flex-col items-center justify-center gap-6 md:flex-row md:gap-4">
          {steps.map((step, i) => (
            <div key={step.num} className="flex items-center gap-4">
              <div className="flex items-center gap-4 rounded-2xl border border-border/20 bg-card/50 px-6 py-4 backdrop-blur-sm">
                <span className="font-[var(--font-display)] text-2xl font-extrabold text-turquoise">
                  {step.num}
                </span>
                <div>
                  <p className="font-[var(--font-display)] font-bold text-foreground">
                    {step.title}
                  </p>
                  <p className="text-sm text-foreground/50">{step.desc}</p>
                </div>
              </div>
              {i < steps.length - 1 && (
                <ArrowRight className="hidden h-5 w-5 text-foreground/30 md:block" />
              )}
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="mx-auto max-w-2xl">
          <div className="overflow-hidden rounded-3xl border border-border/20 bg-card/50 p-6 backdrop-blur-sm md:p-10">
            {submitted ? (
              <div className="flex flex-col items-center py-8 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-turquoise/15">
                  <CheckCircle className="h-8 w-8 text-turquoise" />
                </div>
                <h3 className="font-[var(--font-display)] text-2xl font-bold text-foreground">
                  Dzi&#281;kujemy!
                </h3>
                <p className="mt-2 max-w-md text-foreground/60">
                  Twoja pro&#347;ba o rezerwacj&#281; zosta&#322;a
                  wys&#322;ana. Odezwiemy si&#281; w ci&#261;gu 24 godzin,
                  aby potwierdzi&#263; termin.
                </p>
                <Button
                  onClick={() => setSubmitted(false)}
                  variant="outline"
                  className="mt-6 rounded-full border-foreground/20 bg-foreground/5 text-foreground hover:bg-foreground/10 hover:text-foreground"
                >
                  Wy&#347;lij kolejn&#261; rezerwacj&#281;
                </Button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubmitted(true)
                }}
                className="flex flex-col gap-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label
                      htmlFor="parent-name"
                      className="text-sm font-medium text-foreground/70"
                    >
                      Imi&#281; i nazwisko rodzica
                    </Label>
                    <Input
                      id="parent-name"
                      placeholder="Anna Kowalska"
                      required
                      className="rounded-xl border-border/30 bg-input/50 text-foreground placeholder:text-foreground/30"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label
                      htmlFor="phone"
                      className="text-sm font-medium text-foreground/70"
                    >
                      Telefon
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+48 123 456 789"
                      required
                      className="rounded-xl border-border/30 bg-input/50 text-foreground placeholder:text-foreground/30"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label
                      htmlFor="email"
                      className="text-sm font-medium text-foreground/70"
                    >
                      E-mail
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="anna@example.com"
                      required
                      className="rounded-xl border-border/30 bg-input/50 text-foreground placeholder:text-foreground/30"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label
                      htmlFor="date"
                      className="text-sm font-medium text-foreground/70"
                    >
                      Preferowana data
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      required
                      className="rounded-xl border-border/30 bg-input/50 text-foreground placeholder:text-foreground/30"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label
                      htmlFor="package"
                      className="text-sm font-medium text-foreground/70"
                    >
                      Pakiet
                    </Label>
                    <Select>
                      <SelectTrigger
                        id="package"
                        className="rounded-xl border-border/30 bg-input/50 text-foreground"
                      >
                        <SelectValue placeholder="Wybierz pakiet" />
                      </SelectTrigger>
                      <SelectContent className="bg-card text-card-foreground">
                        <SelectItem value="rakieta">RAKIETA &mdash; 799 z&#322;</SelectItem>
                        <SelectItem value="galaktyka">GALAKTYKA &mdash; 1 199 z&#322;</SelectItem>
                        <SelectItem value="supernova">SUPERNOVA &mdash; 1 699 z&#322;</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label
                      htmlFor="children"
                      className="text-sm font-medium text-foreground/70"
                    >
                      Liczba dzieci
                    </Label>
                    <Input
                      id="children"
                      type="number"
                      min={1}
                      max={25}
                      placeholder="10"
                      required
                      className="rounded-xl border-border/30 bg-input/50 text-foreground placeholder:text-foreground/30"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="child-name"
                    className="text-sm font-medium text-foreground/70"
                  >
                    Imi&#281; solenizanta i wiek
                  </Label>
                  <Input
                    id="child-name"
                    placeholder="Zosia, 6 lat"
                    required
                    className="rounded-xl border-border/30 bg-input/50 text-foreground placeholder:text-foreground/30"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="mt-2 rounded-full bg-turquoise px-8 font-bold text-primary-foreground shadow-lg shadow-turquoise/20 transition-all hover:bg-turquoise/90"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Wy&#347;lij rezerwacj&#281;
                </Button>

                <p className="text-center text-xs text-foreground/40">
                  Odezwiemy si&#281; w ci&#261;gu 24h, aby potwierdzi&#263;
                  dost&#281;pno&#347;&#263; terminu.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
