/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { Logos3 } from "@/components/ui/logo-carousel"
import { urlFor } from "@/lib/sanity/image"
import { ScatteredCirclePatterns } from "@/components/general/scattered-circle-patterns"
import { useTranslations } from "next-intl"

interface Partner {
  _id: string
  description: string
  description_ar?: string
  image: any
  order?: number
}

interface PartnersProps {
  partners?: Partner[]
}

// Fallback data if Sanity is not configured
const fallbackLogos = [
  {
    id: "1",
    image: "/partners/jata.png",
    description: "JATA",
    className: "h-12 md:h-32 w-auto",
  },
  {
    id: "2",
    image: "/partners/nta.png",
    description: "NTA",
    className: "h-12 md:h-32 w-auto",
  },
  {
    id: "3",
    image: "/partners/ahk.png",
    description: "AHK",
    className: "h-12 md:h-32 w-auto",
  },
  {
    id: "4",
    image: "/partners/amcham.png",
    description: "AMCHAM",
    className: "h-12 md:h-32 w-auto",
  },
  {
    id: "5",
    image: "/partners/ustora.png",
    description: "Ustora",
    className: "h-12 md:h-32 w-auto",
  },
  {
    id: "6",
    image: "/partners/italianchamber.png",
    description: "Italian Chamber",
    className: "h-12 md:h-32 w-auto",
  },
  {
    id: "7",
    image: "/partners/iata.png",
    description: "IATA",
    className: "h-12 md:h-32 w-auto",
  },
  {
    id: "8",
    image: "/partners/drv.png",
    description: "DRV",
    className: "h-12 md:h-32 w-auto",
  },
]

export function Partners({ partners }: PartnersProps) {
  const t = useTranslations("partners")

  const logos =
    partners && partners.length > 0
      ? partners.map((partner) => ({
          id: partner._id,
          image: partner.image
            ? urlFor(partner.image).url()
            : "/partners/jata.png",
          description: partner.description,
          className: "h-12 md:h-20 w-auto",
        }))
      : fallbackLogos

  return (
    <section id="partners" className="relative py-20 px-4 md:px-8 overflow-visible">
      <ScatteredCirclePatterns count={2} side="both" opacity={0.5} />
      <div className="relative z-20 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-4 mb-10">
          <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            {t("label")}
          </span>
          <h2 className="text-3xl font-medium md:text-4xl lg:text-5xl">
            {t("heading")}
          </h2>
          <p className="max-w-lg text-muted-foreground">
            {t("description")}
          </p>
        </div>

        {/* Partner Logos Carousel */}
        <Logos3 logos={logos} />
      </div>
    </section>
  )
}
