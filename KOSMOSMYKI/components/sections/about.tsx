import { Star, Heart, Rocket } from "lucide-react"

export function AboutSection() {
  return (
    <section id="o-nas" className="stars-bg relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col items-center gap-16 lg:flex-row lg:gap-20">
          {/* Left - Text */}
          <div className="flex-1">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-turquoise/20 bg-turquoise/10 px-4 py-1.5">
              <Rocket className="h-4 w-4 text-turquoise" />
              <span className="text-sm font-medium text-turquoise">
                O nas
              </span>
            </div>

            <h2 className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
              <span className="text-balance">
                Magiczny kosmiczny{" "}
                <span className="text-turquoise">wszech&#347;wiat</span> dla
                dzieci
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-foreground/70">
              Kosmosmyki to wyj&#261;tkowe miejsce, gdzie dzieci&#281;ca
              wyobra&#378;nia nie ma granic. Stworzylimy kosmiczn&#261;
              przestrze&#324; pe&#322;n&#261; przygody, rado&#347;ci i
              bezpiecznej zabawy na najwy&#380;szym poziomie.
            </p>

            <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-foreground/60">
              Ka&#380;dy element naszego placu zabaw zosta&#322; zaprojektowany
              z my&#347;l&#261; o bezpiecze&#324;stwie i rozwoju dzieci. Rodzice
              mog&#261; odpocz&#261;&#263; w komfortowej strefie, podczas gdy
              mali astronauci odkrywaj&#261; kosmiczne przygody.
            </p>

            <div className="mt-8 flex flex-wrap gap-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-turquoise/10">
                  <Star className="h-6 w-6 text-turquoise" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">500+</p>
                  <p className="text-sm text-foreground/60">
                    Zorganizowanych urodzin
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange/10">
                  <Heart className="h-6 w-6 text-orange" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    10 000+
                  </p>
                  <p className="text-sm text-foreground/60">
                    Szcz&#281;&#347;liwych dzieci
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Visual Cards */}
          <div className="flex flex-1 flex-col gap-4">
            <div className="overflow-hidden rounded-3xl border border-border/20 bg-card/50 p-6 backdrop-blur-sm">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-turquoise/15">
                <Rocket className="h-6 w-6 text-turquoise" />
              </div>
              <h3 className="font-[var(--font-display)] text-xl font-bold text-foreground">
                Kosmiczna misja zabawy
              </h3>
              <p className="mt-2 text-base leading-relaxed text-foreground/60">
                Ka&#380;da wizyta to nowa kosmiczna przygoda. Nasze strefy
                tematyczne przenosz&#261; dzieci w sam &#347;rodek
                mi&#281;dzygwiezdnej podr&oacute;&#380;y.
              </p>
            </div>
            <div className="flex gap-4">
              <div className="flex-1 overflow-hidden rounded-3xl border border-border/20 bg-card/50 p-6 backdrop-blur-sm">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange/15">
                  <Heart className="h-6 w-6 text-orange" />
                </div>
                <h3 className="font-[var(--font-display)] text-lg font-bold text-foreground">
                  Bezpieczne &#347;rodowisko
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/60">
                  Certyfikowane materia&#322;y, atestowane urz&#261;dzenia i
                  sta&#322;y nadz&oacute;r.
                </p>
              </div>
              <div className="flex-1 overflow-hidden rounded-3xl border border-border/20 bg-card/50 p-6 backdrop-blur-sm">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-softpurple/15">
                  <Star className="h-6 w-6 text-softpurple" />
                </div>
                <h3 className="font-[var(--font-display)] text-lg font-bold text-foreground">
                  Premium jako&#347;&#263;
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/60">
                  Dba&#322;o&#347;&#263; o ka&#380;dy detal i wyj&#261;tkowe
                  doznania.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
