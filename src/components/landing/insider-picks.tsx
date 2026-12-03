/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Link } from "@/i18n/navigation"
import { WobbleCard } from "@/components/ui/wobble-card"
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { urlFor } from "@/lib/sanity/image"
import { ScatteredCirclePatterns } from "@/components/general/scattered-circle-patterns"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import type { Package } from "@/lib/sanity/fetch"
import { useTranslations } from "next-intl"
import { localizedField } from "@/lib/i18n/localized-field"

interface InsiderPicksProps {
  packages?: Package[]
  locale?: string
}

// Fallback data if Sanity is not configured
const fallbackItems = [
  {
    title: "Valley of the Kings",
    description:
      "Discover the ancient tombs of pharaohs in Luxor's most famous necropolis.",
    image: "/insider1.png",
    href: "",
  },
  {
    title: "Karnak Temple Complex",
    description:
      "Explore the magnificent temple complex dedicated to the god Amun in Luxor.",
    image: "/insider2.png",
    href: "",
  },
  {
    title: "Philae Temple",
    description:
      "Visit the beautiful island temple dedicated to the goddess Isis in Aswan.",
    image: "/insider3.png",
    href: "",
  },
  {
    title: "Abu Simbel Temples",
    description:
      "Marvel at Ramesses II's colossal rock-cut temples, one of Egypt's most impressive monuments near Aswan.",
    image: "/insider4.png",
    href: "",
  },
  {
    title: "Luxor Temple",
    description:
      "Experience the grandeur of this ancient temple complex along the Nile in Luxor.",
    image: "/insider5.png",
    href: "",
  },
  {
    title: "Nubian Villages",
    description:
      "Immerse yourself in the vibrant culture and colorful architecture of Aswan's Nubian communities.",
    image: "/insider6.png",
    href: "",
  },
  {
    title: "Temple of Hatshepsut",
    description:
      "Admire the unique mortuary temple of Egypt's female pharaoh, set against the cliffs of Deir el-Bahari in Luxor.",
    image: "/insider7.png",
    href: "",
  },
]

/**
 * Column span for the 3-column bento grid: every 4th and 7th card is wide, and
 * the last card stretches to fill its row so no row ends half empty.
 */
function bentoSpan(index: number, total: number) {
  const span = (i: number) => (i % 7 === 3 || i % 7 === 6 ? 2 : 1)
  let used = 0
  for (let i = 0; i < index; i++) used = (used + span(i)) % 3
  if (index === total - 1) return ["md:col-span-3", "md:col-span-2", ""][used]
  return span(index) === 2 ? "md:col-span-2" : ""
}

export default function InsiderPicks({
  packages,
  locale = "en",
}: InsiderPicksProps) {
  const t = useTranslations("insiderPicks")
  const tCommon = useTranslations("common")

  const items =
    packages && packages.length > 0
      ? packages.map((pkg) => ({
          title: localizedField(pkg, "title", locale),
          description: localizedField(pkg, "excerpt", locale),
          image: pkg.image ? urlFor(pkg.image).url() : "/insider1.png",
          href: `/packages/${pkg.slug.current}`,
        }))
      : fallbackItems
  const [carouselApi, setCarouselApi] = useState<CarouselApi>()
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const INITIAL_COUNT = 7
  const desktopItems = expanded ? items : items.slice(0, INITIAL_COUNT)
  const hasMore = items.length > INITIAL_COUNT

  useEffect(() => {
    if (!carouselApi) {
      return
    }
    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev())
      setCanScrollNext(carouselApi.canScrollNext())
      setCurrentSlide(carouselApi.selectedScrollSnap())
    }
    updateSelection()
    carouselApi.on("select", updateSelection)
    return () => {
      carouselApi.off("select", updateSelection)
    }
  }, [carouselApi])

  return (
    <section
      id="insider-picks"
      className="relative px-4 py-12 md:px-8 md:py-20 overflow-visible"
    >
      <ScatteredCirclePatterns count={3} side="both" opacity={0.5} />
      <div className="relative z-20 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-4 mb-8 md:mb-16">
          <span className="font-tagline text-sm text-muted-foreground">
            {t("label")}
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-card-foreground">
            {t("heading")}
          </h2>
          <p className="max-w-lg text-muted-foreground">{t("description")}</p>
        </div>

        {/* Mobile Carousel */}
        <div className="block md:hidden" role="region" aria-label={t("heading")}>
          <Carousel
            setApi={setCarouselApi}
            opts={{
              dragFree: true,
            }}
          >
            <CarouselContent className="ms-0">
              {items.map((item) => (
                <CarouselItem
                  key={item.href || item.title}
                  className="basis-[88%] pe-4 sm:basis-[65%]"
                >
                  <WobbleCard
                    containerClassName="h-72 rounded-lg"
                    className="h-full"
                  >
                    <InsiderCard item={item} />
                  </WobbleCard>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          {items.length > 1 && (
            <div className="mt-4 flex items-center justify-center gap-3 text-sm text-muted-foreground">
              <button
                type="button"
                onClick={() => carouselApi?.scrollPrev()}
                disabled={!canScrollPrev}
                className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-card transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label={t("previousPick")}
              >
                <ChevronLeft aria-hidden="true" className="size-4 rtl:rotate-180" />
              </button>
              <span className="min-w-16 text-center font-medium tabular-nums" aria-live="polite">
                {currentSlide + 1} <span className="mx-1">/</span> {items.length}
              </span>
              <button
                type="button"
                onClick={() => carouselApi?.scrollNext()}
                disabled={!canScrollNext}
                className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-card transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label={t("nextPick")}
              >
                <ChevronRight aria-hidden="true" className="size-4 rtl:rotate-180" />
              </button>
            </div>
          )}
        </div>

        {/* Desktop Bento Grid */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-4">
          {desktopItems.map((item, i) => (
            <div key={item.href || item.title} className={bentoSpan(i, desktopItems.length)}>
              <WobbleCard containerClassName="rounded-lg" className="h-full">
                <InsiderCard item={item} />
              </WobbleCard>
            </div>
          ))}
        </div>
        {hasMore && (
          <div className="hidden md:flex justify-center mt-8">
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
            >
              {expanded
                ? tCommon("showLess")
                : t("showAllPicks", { count: items.length })}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

function InsiderCard({
  item,
}: {
  item: {
    title: string
    description: string
    image: string | any
    href?: string
  }
}) {
  const tCommon = useTranslations("common")
  const content = (
    <div
      className={`group relative w-full overflow-hidden ${item.href ? "cursor-pointer" : ""}`}
    >
      <div className="relative h-72 md:h-80 w-full">
        <Image
          src={item.image}
          alt={item.title}
          fill
          loading="lazy"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-end p-6">
          <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
            {item.title}
          </h3>
          <p className="text-sm text-white/80 line-clamp-2">
            {item.description}
          </p>
          {item.href && (
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors group-hover:text-brand-peach">
              {tCommon("readMore")}
              <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
            </span>
          )}
        </div>
      </div>
    </div>
  )

  if (item.href) {
    return <Link href={item.href}>{content}</Link>
  }

  return content
}
