import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Camera } from "lucide-react"

const images = [
  {
    src: "/images/hero-space.jpg",
    alt: "Kosmiczna przestrze\u0144 zabaw",
    featured: true,
  },
  {
    src: "/images/attractions-space.jpg",
    alt: "Atrakcje dla dzieci",
    featured: false,
  },
  {
    src: "/images/birthday-party.jpg",
    alt: "Urodziny w Kosmosmyki",
    featured: false,
  },
  {
    src: "/images/gallery-1.jpg",
    alt: "Basen z kulkami",
    featured: false,
  },
  {
    src: "/images/gallery-2.jpg",
    alt: "Zje\u017Cd\u017Calnie kosmiczne",
    featured: false,
  },
  {
    src: "/images/gallery-3.jpg",
    alt: "Strefa relaksu",
    featured: false,
  },
]

export function GallerySection() {
  const featured = images.find((i) => i.featured)
  const grid = images.filter((i) => !i.featured)

  return (
    <section id="galeria" className="stars-bg relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange/20 bg-orange/10 px-4 py-1.5">
            <Camera className="h-4 w-4 text-orange" />
            <span className="text-sm font-medium text-orange">
              Galeria
            </span>
          </div>
          <h2 className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">
              Zobacz nasz{" "}
              <span className="text-orange">kosmiczny &#347;wiat</span>
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-foreground/60">
            Zajrzyj do naszej galerii i przekonaj si&#281;, jak wygl&#261;da
            kosmiczna zabawa.
          </p>
        </div>

        {/* Gallery */}
        <div className="flex flex-col gap-4 lg:flex-row">
          {/* Featured Image */}
          {featured && (
            <div className="overflow-hidden rounded-3xl lg:w-1/2">
              <Image
                src={featured.src}
                alt={featured.alt}
                width={800}
                height={600}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          )}

          {/* Grid */}
          <div className="grid flex-1 grid-cols-2 gap-4">
            {grid.map((img, i) => (
              <div
                key={i}
                className={`overflow-hidden rounded-2xl ${i === 0 ? "col-span-2" : ""}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={i === 0 ? 800 : 400}
                  height={i === 0 ? 300 : 300}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Button
            asChild
            size="lg"
            className="rounded-full bg-orange px-8 font-bold text-secondary-foreground shadow-lg shadow-orange/20 transition-all hover:bg-orange/90"
          >
            <a href="#rezerwacja">Chc&#281; takie urodziny!</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
