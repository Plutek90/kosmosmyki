import type { Metadata } from "next"
import { Nunito, Baloo_2 } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const nunito = Nunito({
  subsets: ["latin", "latin-ext"],
  variable: "--font-nunito",
  display: "swap",
})

const baloo2 = Baloo_2({
  subsets: ["latin", "latin-ext"],
  variable: "--font-baloo2",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Kosmosmyki - Kosmiczny plac zabaw i urodziny dla dzieci",
  description:
    "Kosmosmyki to premium kosmiczny plac zabaw dla dzieci. Organizujemy niezapomniane urodziny w kosmicznym stylu. Bezpieczna zabawa, animacje i strefa relaksu dla rodzicow.",
  keywords: [
    "plac zabaw",
    "urodziny dla dzieci",
    "kosmiczny plac zabaw",
    "sala zabaw",
    "imprezy urodzinowe",
    "Kosmosmyki",
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pl" className="scroll-smooth">
      <body
        className={`${nunito.variable} ${baloo2.variable} font-sans antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  )
}
