"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "../ui/button"
import { urlFor } from "@/lib/sanity/image"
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

interface HeroSlide {
  id: string
  img: string
  title?: string
  description?: string
  href?: string
  isDynamic: boolean
  heroOrder: number
  sourceIndex: number
}

const AUTO_SLIDE_INTERVAL_MS = 6000
const UNORDERED_HERO_ITEM = Number.MAX_SAFE_INTEGER

const fallbackSlides: HeroSlide[] = [
  {
    id: "fallback-1",
    img: "/hero1.jpg",
    isDynamic: false,
    heroOrder: 1,
    sourceIndex: 0,
  },
  {
    id: "fallback-2",
    img: "/hero2.jpg",
    isDynamic: false,
    heroOrder: 2,
    sourceIndex: 1,
  },
  {
    id: "fallback-3",
    img: "/hero3.jpg",
    isDynamic: false,
    heroOrder: 3,
    sourceIndex: 2,
  },
  {
    id: "fallback-4",
    img: "/hero4.jpg",
    isDynamic: false,
    heroOrder: 4,
    sourceIndex: 3,
  },
  {
    id: "fallback-5",
    img: "/hero5.jpg",
    isDynamic: false,
    heroOrder: 5,
    sourceIndex: 4,
  },
  {
    id: "fallback-6",
    img: "/hero6.jpg",
    isDynamic: false,
    heroOrder: 6,
    sourceIndex: 5,
  },
  {
    id: "fallback-7",
    img: "/hero7.jpg",
    isDynamic: false,
    heroOrder: 7,
    sourceIndex: 6,
  },
  {
    id: "fallback-8",
    img: "/hero8.jpg",
    isDynamic: false,
    heroOrder: 8,
    sourceIndex: 7,
  },
]

function getSanityImageUrl(image: any) {
  if (!image) return ""

  const builder = urlFor(image)
  return "width" in builder ? builder.width(1920).url() : builder.url()
}

function isHeroSlide(slide: HeroSlide | null): slide is HeroSlide {
  return Boolean(slide)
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

  const dynamicSlides = useMemo(() => {
    const destinationSlides = (destinations ?? [])
      .map((destination, index): HeroSlide | null => {
        const slug = destination.slug?.current
        const img = getSanityImageUrl(destination.image)

        if (!destination.showInHero || !slug || !img) {
          return null
        }

        return {
          id: `destination-${destination._id}`,
          img,
          title: localizedField(destination, "title", locale),
          description: localizedField(destination, "description", locale),
          href: `/destinations/${slug}`,
          isDynamic: true,
          heroOrder: destination.heroOrder ?? UNORDERED_HERO_ITEM,
          sourceIndex: index,
        }
      })
      .filter(isHeroSlide)

    const categorySourceOffset = destinations?.length ?? 0
    const categorySlides = (categories ?? [])
      .map((category, index): HeroSlide | null => {
        const slug = category.slug?.current
        const img = getSanityImageUrl(category.image)

        if (!category.showInHero || !slug || !img) {
          return null
        }

        return {
          id: `category-${category._id}`,
          img,
          title: localizedField(category, "title", locale),
          description: localizedField(category, "description", locale),
          href: `/categories/${slug}`,
          isDynamic: true,
          heroOrder: category.heroOrder ?? UNORDERED_HERO_ITEM,
          sourceIndex: categorySourceOffset + index,
        }
      })
      .filter(isHeroSlide)

    return [...destinationSlides, ...categorySlides].sort(
      (a, b) => a.heroOrder - b.heroOrder || a.sourceIndex - b.sourceIndex,
    )
  }, [categories, destinations, locale])

  const staticSlides = useMemo(() => {
    if (!heroData?.images?.length) {
      return fallbackSlides
    }

    return heroData.images
      .map((image, index): HeroSlide | null => {
        const img = getSanityImageUrl(image)

        if (!img) {
          return null
        }

        return {
          id: `hero-image-${index}`,
          img,
          isDynamic: false,
          heroOrder: index,
          sourceIndex: index,
        }
      })
      .filter(isHeroSlide)
  }, [heroData])

  const slides = dynamicSlides.length > 0 ? dynamicSlides : staticSlides
  const isDynamicHero = dynamicSlides.length > 0
  const [current, setCurrent] = useState(0)
  const visibleCurrent = current < slides.length ? current : 0
  const activeSlide = slides[visibleCurrent] ?? slides[0]

  useEffect(() => {
    if (slides.length <= 1) return

    const intervalId = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, AUTO_SLIDE_INTERVAL_MS)

    return () => window.clearInterval(intervalId)
  }, [slides.length])

  const eyebrow = heroData
    ? localizedField(heroData, "eyebrow", locale) || t("eyebrow")
    : t("eyebrow")
  const fallbackHeading = heroData
    ? localizedField(heroData, "heading", locale) || t("heading")
    : t("heading")
  const fallbackDescription = heroData
    ? localizedField(heroData, "description", locale) || t("description")
    : t("description")
  const heading = isDynamicHero
    ? activeSlide?.title || fallbackHeading
    : fallbackHeading
  const description = isDynamicHero
    ? activeSlide?.description || ""
    : fallbackDescription
  const tagline = heroData
    ? localizedField(heroData, "tagline", locale) || t("tagline")
    : t("tagline")
  const cta1Label = heroData
    ? localizedField(heroData, "cta1Label", locale) || t("cta1")
    : t("cta1")
  const cta1Link = isDynamicHero
    ? activeSlide?.href || "#where-to-go"
    : heroData?.cta1Link || "#where-to-go"
  const cta2Label = heroData
    ? localizedField(heroData, "cta2Label", locale) || t("cta2")
    : t("cta2")
  const cta2Link = heroData?.cta2Link || "/plan-your-trip"
  const isCta2External = cta2Link.startsWith("http")

  const nextSlide = () =>
    setCurrent((prev) => (slides.length ? (prev + 1) % slides.length : 0))
  const prevSlide = () =>
    setCurrent((prev) =>
      slides.length ? (prev - 1 + slides.length) % slides.length : 0,
    )

  return (
    <div id="hero" className="relative w-full h-screen overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-in-out",
            i === visibleCurrent ? "opacity-100 z-10" : "opacity-0 z-0",
          )}
        >
          <>
            <Image
              src={slide.img}
              alt={slide.title || "FreeGo Tours"}
              fill
              className="object-cover object-center"
              priority={i === 0}
              loading={i === 0 ? "eager" : "lazy"}
              sizes="100vw"
              quality={i === 0 ? 75 : 60}
            />
            <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
          </>
        </div>
      ))}

      <div className="absolute inset-0 z-20 flex items-end justify-start md:pb-44 pb-24 px-4 pointer-events-none max-w-7xl mx-auto w-full">
        <div className="pointer-events-auto space-y-4 md:space-y-6 w-full">
          <p className="font-tagline text-sm md:text-base text-brand-peach drop-shadow-lg">
            {eyebrow}
          </p>
          <h1 className="font-display text-white text-4xl md:text-6xl lg:text-7xl tracking-wider drop-shadow-2xl max-w-4xl">
            {heading}
          </h1>
          {description && (
            <p className="text-white/95 text-base md:text-lg drop-shadow-lg max-w-2xl">
              {description}
            </p>
          )}
          <p className="font-tagline text-sm md:text-base text-white/90 drop-shadow-lg max-w-2xl">
            {tagline}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3 mt-6 w-full">
            <div className="flex flex-wrap gap-3">
              <Button
                variant="ghost"
                className="p-6 rounded-md text-white font-semibold text-sm md:text-lg border border-brand-peach/60 hover:bg-transparent hover:text-white"
                aria-label={cta1Label}
                asChild
              >
                <a href={cta1Link}>{cta1Label}</a>
              </Button>
              <Button
                variant="default"
                className="p-6 rounded-md font-semibold text-sm md:text-lg bg-[#7a5c28] text-white hover:bg-[#7a5c28]/90"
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
                className="bg-brand-green/30 backdrop-blur-sm rounded-2xl p-2 md:p-3 transition-all duration-200 text-white focus:outline-none focus:ring-2 focus:ring-brand-green/50 border border-brand-green/50"
                onClick={prevSlide}
                aria-label={t("previousSlide")}
              >
                <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 rtl:rotate-180" />
              </button>
              <button
                className="bg-brand-green/30 backdrop-blur-sm rounded-2xl p-2 md:p-3 transition-all duration-200 text-white focus:outline-none focus:ring-2 focus:ring-brand-green/50 border border-brand-green/50"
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
