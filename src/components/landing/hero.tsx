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
import Link from "next/link"
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "../ui/carousel"
import type { Category } from "@/lib/sanity/fetch"
import { useTranslations } from "next-intl"
import { localizedField } from "@/lib/i18n/localized-field"

/* eslint-disable @typescript-eslint/no-explicit-any */
export interface HeroData {
  _id?: string
  images?: any[]
  heading?: string
  heading_ar?: string
  description?: string
  description_ar?: string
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
  locale = "en",
}: {
  heroData?: HeroData | null
  categories?: Category[]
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

  const heading = heroData
    ? localizedField(heroData, "heading", locale) || t("heading")
    : t("heading")
  const description = heroData
    ? localizedField(heroData, "description", locale) || t("description")
    : t("description")
  const cta1Label = heroData
    ? localizedField(heroData, "cta1Label", locale) || t("cta1")
    : t("cta1")
  const cta1Link = heroData?.cta1Link || "#where-to-go"
  const cta2Label = heroData
    ? localizedField(heroData, "cta2Label", locale) || t("cta2")
    : t("cta2")
  const cta2Link = heroData?.cta2Link || "https://wa.me/201066109968"
  const isCta2External = cta2Link.startsWith("http")

  const fallbackServices = locale === "ar" ? fallbackServicesAr : fallbackServicesEn
  const services: ServiceItem[] =
    categories && categories.length > 0
      ? categories.map((cat) => ({
          title: localizedField(cat, "title", locale),
          subtitle: localizedField(cat, "description", locale),
          icon: getCategoryIcon(cat.slug.current),
          href: `/categories/${cat.slug.current}`,
        }))
      : fallbackServices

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
          <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-bold tracking-wider drop-shadow-2xl max-w-4xl">
            {heading}
          </h1>
          <p className="text-white/95 text-base md:text-lg drop-shadow-lg max-w-2xl">
            {description}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3 mt-6 w-full">
            <div className="flex flex-wrap gap-3">
              <Button
                variant="ghost"
                className="p-6 rounded-none text-white font-semibold text-sm md:text-lg border border-gray-300 hover:bg-transparent hover:text-white"
                aria-label={cta1Label}
                asChild
              >
                <a href={cta1Link}>{cta1Label}</a>
              </Button>
              <Button
                variant="ghost"
                className="p-6 rounded-none text-white font-semibold text-sm md:text-lg border border-gray-300 hover:bg-transparent hover:text-white"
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
                className="bg-(--brand-peach)/30 backdrop-blur-sm rounded-2xl p-2 md:p-3 transition-all duration-200 text-white focus:outline-none focus:ring-2 focus:ring-(--brand-peach)/50"
                onClick={prevSlide}
                aria-label={t("previousSlide")}
              >
                <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 rtl:rotate-180" />
              </button>
              <button
                className="bg-(--brand-peach)/30 backdrop-blur-sm rounded-2xl p-2 md:p-3 transition-all duration-200 text-white focus:outline-none focus:ring-2 focus:ring-(--brand-peach)/50"
                onClick={nextSlide}
                aria-label={t("nextSlide")}
              >
                <ChevronRight className="w-5 h-5 md:w-6 md:h-6 rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Access Services */}
      <div className="absolute bottom-0 start-0 end-0 z-15 px-2 sm:px-4 md:px-8 py-3 md:py-4 lg:py-6">
        {/* Desktop: grid */}
        <div className="hidden md:grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3 md:gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Link
                key={index}
                href={service.href}
                className="flex items-center gap-1.5 sm:gap-2 hover:opacity-80 transition-opacity"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-8 md:h-8 text-white" />
                </div>
                <div className="min-w-0">
                  <span className="block text-white text-xs sm:text-sm font-medium">
                    {service.title}
                  </span>
                  <span className="hidden md:block text-white/85 text-xs leading-snug">
                    {service.subtitle}
                  </span>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Mobile: carousel */}
        <div className="md:hidden">
          <Carousel
            setApi={setSvcApi}
            opts={{ align: "start", dragFree: true }}
            className="w-full"
          >
            <CarouselContent className="-ms-2">
              {services.map((service, index) => {
                const Icon = service.icon
                return (
                  <CarouselItem key={index} className="ps-2 basis-[160px]">
                    <Link
                      href={service.href}
                      className="flex items-center gap-1.5"
                    >
                      <div className="w-9 h-9 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-white text-xs font-medium">
                        {service.title}
                      </span>
                    </Link>
                  </CarouselItem>
                )
              })}
            </CarouselContent>
          </Carousel>
          {/* Mobile pagination */}
          <div className="flex items-center justify-center gap-3 mt-2 text-white/60 text-xs">
            <button
              onClick={() => svcApi?.scrollPrev()}
              className="hover:text-white transition-colors"
              aria-label={t("previous")}
            >
              <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
            </button>
            <span className="tabular-nums">
              {svcCurrent + 1} — {services.length}
            </span>
            <button
              onClick={() => svcApi?.scrollNext()}
              className="hover:text-white transition-colors"
              aria-label={t("next")}
            >
              <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
