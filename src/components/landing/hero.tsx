"use client"

import { useState, useEffect } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Package,
  Compass,
  Car,
  Building2,
  Ship,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "../ui/button"
import { urlFor } from "@/lib/sanity/image"
import { CarouselApi } from "../ui/carousel"
import type { Category, Destination } from "@/lib/sanity/fetch"
import { useTranslations } from "next-intl"
import { localizedField } from "@/lib/i18n/localized-field"

/* eslint-disable @typescript-eslint/no-explicit-any */
export interface HeroData {
  _id?: string
  images?: any[]
  eyebrow?: string
  eyebrow_ar?: string
  heading?: string
  heading_ar?: string
  description?: string
  description_ar?: string
  tagline?: string
  tagline_ar?: string
  cta1Label?: string
  cta1Label_ar?: string
  cta1Link?: string
  cta2Label?: string
  cta2Label_ar?: string
  cta2Link?: string
}

const fallbackSlides = [
  { img: "/hero1.jpg" },
  { img: "/hero2.jpg" },
  { img: "/hero3.jpg" },
  { img: "/hero4.jpg" },
  { img: "/hero5.jpg" },
  { img: "/hero6.jpg" },
  { img: "/hero7.jpg" },
  { img: "/hero8.jpg" },
]

interface ServiceItem {
  title: string
  subtitle: string
  icon: LucideIcon
  href: string
}

const fallbackServicesEn: ServiceItem[] = [
  {
    title: "Travel Packages",
    subtitle: "Carefully designed journeys across Egypt.",
    icon: Package,
    href: "#",
  },
  {
    title: "Day Tours & Excursions",
    subtitle: "Flexible cultural and nature-based experiences.",
    icon: Compass,
    href: "#",
  },
  {
    title: "Transfers",
    subtitle: "Reliable ground and water transportation.",
    icon: Car,
    href: "#",
  },
  {
    title: "Hotels",
    subtitle: "Accommodations to match your style.",
    icon: Building2,
    href: "#",
  },
  {
    title: "Nile Cruises",
    subtitle: "Timeless sailing experiences.",
    icon: Ship,
    href: "#",
  },
]

const fallbackServicesAr: ServiceItem[] = [
  {
    title: "باقات السفر",
    subtitle: "رحلات مصممة بعناية عبر مصر.",
    icon: Package,
    href: "#",
  },
  {
    title: "جولات يومية",
    subtitle: "تجارب ثقافية وطبيعية مرنة.",
    icon: Compass,
    href: "#",
  },
  {
    title: "التنقلات",
    subtitle: "نقل بري ومائي موثوق.",
    icon: Car,
    href: "#",
  },
  {
    title: "الفنادق",
    subtitle: "إقامة تناسب أسلوبك.",
    icon: Building2,
    href: "#",
  },
  {
    title: "كروز نيلي",
    subtitle: "تجارب إبحار خالدة.",
    icon: Ship,
    href: "#",
  },
]

// Map known category slugs to icons
const CATEGORY_ICON_MAP: Record<string, LucideIcon> = {
  "travel-packages": Package,
  packages: Package,
  "day-tours": Compass,
  "day-tours-excursions": Compass,
  excursions: Compass,
  transfers: Car,
  hotels: Building2,
  "nile-cruises": Ship,
  cruises: Ship,
}

function getCategoryIcon(slug: string): LucideIcon {
  for (const [key, icon] of Object.entries(CATEGORY_ICON_MAP)) {
    if (slug.includes(key)) return icon
  }
  return Compass
}

export default function Hero({
  heroData,
  categories,
  destinations,
  locale = "en",
}: {
  heroData?: HeroData | null
  categories?: Category[]
  destinations?: Destination[]
  locale?: string
}) {
  const t = useTranslations("hero")

  const slides =
    heroData?.images && heroData.images.length > 0
      ? heroData.images.map((img) => {
          const builder = urlFor(img)
          const url =
            "width" in builder ? builder.width(1920).url() : builder.url()
          return { img: url }
        })
      : fallbackSlides

  const eyebrow = heroData
    ? localizedField(heroData, "eyebrow", locale) || t("eyebrow")
    : t("eyebrow")
  const heading = heroData
    ? localizedField(heroData, "heading", locale) || t("heading")
    : t("heading")
  const description = heroData
    ? localizedField(heroData, "description", locale) || t("description")
    : t("description")
  const tagline = heroData
    ? localizedField(heroData, "tagline", locale) || t("tagline")
    : t("tagline")
  const cta1Label = heroData
    ? localizedField(heroData, "cta1Label", locale) || t("cta1")
    : t("cta1")
  const cta1Link = heroData?.cta1Link || "#where-to-go"
  const cta2Label = heroData
    ? localizedField(heroData, "cta2Label", locale) || t("cta2")
    : t("cta2")
  const cta2Link = heroData?.cta2Link || "https://wa.me/201066109968"
  const isCta2External = cta2Link.startsWith("http")

  const fallbackServices =
    locale === "ar" ? fallbackServicesAr : fallbackServicesEn

  // Build dynamic hero items from destinations and categories with showInHero flag
  const heroItems: ServiceItem[] = []

  // Destinations
  if (destinations && destinations.length > 0) {
    const destItems = destinations
      .filter((d) => d.showInHero)
      .sort((a, b) => (a.heroOrder ?? 0) - (b.heroOrder ?? 0))
      .map((d) => ({
        title: localizedField(d, "title", locale),
        subtitle: localizedField(d, "description", locale),
        icon: getCategoryIcon(d.slug?.current ?? ""),
        href: `/destinations/${d.slug?.current}`,
      }))
    heroItems.push(...destItems)
  }

  // Categories
  if (categories && categories.length > 0) {
    const catItems = categories
      .filter((c) => c.showInHero)
      .sort((a, b) => (a.heroOrder ?? 0) - (b.heroOrder ?? 0))
      .map((c) => ({
        title: localizedField(c, "title", locale),
        subtitle: localizedField(c, "description", locale),
        icon: getCategoryIcon(c.slug.current),
        href: `/categories/${c.slug.current}`,
      }))
    heroItems.push(...catItems)
  }

  const services: ServiceItem[] =
    heroItems.length > 0 ? heroItems : fallbackServices

  const [current, setCurrent] = useState(0)
  const [svcApi, setSvcApi] = useState<CarouselApi>()
  const [svcCurrent, setSvcCurrent] = useState(0)

  useEffect(() => {
    if (!svcApi) return
    const update = () => setSvcCurrent(svcApi.selectedScrollSnap())
    update()
    svcApi.on("select", update)
    return () => {
      svcApi.off("select", update)
    }
  }, [svcApi])

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length)
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)

  return (
    <div id="hero" className="relative w-full h-screen overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-in-out",
            i === current ? "opacity-100 z-10" : "opacity-0 z-0",
          )}
        >
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.img})` }}
          >
            <div className="absolute inset-0 bg-black/40" />
          </div>
        </div>
      ))}

      {/* Static hero content overlay */}
      <div className="absolute inset-0 z-20 flex items-end justify-start md:pb-44 pb-24 px-4 pointer-events-none max-w-7xl mx-auto w-full">
        <div className="pointer-events-auto space-y-4 md:space-y-6 w-full">
          <p className="font-tagline text-sm md:text-base text-brand-peach drop-shadow-lg">
            {eyebrow}
          </p>
          <h1 className="font-display text-white text-4xl md:text-6xl lg:text-7xl tracking-wider drop-shadow-2xl max-w-4xl">
            {heading}
          </h1>
          <p className="text-white/95 text-base md:text-lg drop-shadow-lg max-w-2xl">
            {description}
          </p>
          <p className="font-tagline text-sm md:text-base text-white/90 drop-shadow-lg max-w-2xl">
            {tagline}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3 mt-6 w-full">
            <div className="flex flex-wrap gap-3">
              <Button
                variant="ghost"
                className="p-6 rounded-none text-white font-semibold text-sm md:text-lg border border-brand-peach/60 hover:bg-transparent hover:text-white"
                aria-label={cta1Label}
                asChild
              >
                <a href={cta1Link}>{cta1Label}</a>
              </Button>
              <Button
                variant="default"
                className="p-6 rounded-none font-semibold text-sm md:text-lg hover:bg-primary/90"
                aria-label={cta2Label}
                asChild
              >
                <a
                  href={cta2Link}
                  {...(isCta2External
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {cta2Label}
                </a>
              </Button>
            </div>
            <div className="flex items-center gap-3">
              <button
                className="bg-brand-green/30 backdrop-blur-sm rounded-2xl p-2 md:p-3 transition-all duration-200 text-white focus:outline-none focus:ring-2 focus:ring-brand-green/50"
                onClick={prevSlide}
                aria-label={t("previousSlide")}
              >
                <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 rtl:rotate-180" />
              </button>
              <button
                className="bg-brand-green/30 backdrop-blur-sm rounded-2xl p-2 md:p-3 transition-all duration-200 text-white focus:outline-none focus:ring-2 focus:ring-brand-green/50"
                onClick={nextSlide}
                aria-label={t("nextSlide")}
              >
                <ChevronRight className="w-5 h-5 md:w-6 md:h-6 rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
