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
import { urlForOptimized } from "@/lib/sanity/image"
import { ScatteredCirclePatterns } from "@/components/general/scattered-circle-patterns"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useTranslations } from "next-intl"
import { localizedField } from "@/lib/i18n/localized-field"
import { useDestinationHoverVideo } from "@/components/destinations/use-destination-hover-video"
import { destinationHref } from "@/lib/superseded-listings"

interface Destination {
  _id: string
  title: string
  title_ar?: string
  description: string
  description_ar?: string
  image: any
  hoverVideo?: { asset?: { url?: string } }
  slug?: { current: string }
}

interface WhereToGoProps {
  destinations?: Destination[]
  locale?: string
}

// Fallback data if Sanity is not configured
const fallbackLocationsEn = [
  {
    title: "Private Travel",
    description:
      "Wherever you want to go, whatever you want to do – our experts will craft the adventure of your dreams.",
    image: "/insider1.png",
    slug: undefined,
  },
  {
    title: "Small Group Journeys",
    description:
      "Our guided itineraries bring together likeminded travellers seeking shared experiences.",
    image: "/insider2.png",
    slug: undefined,
  },
  {
    title: "Safari",
    description:
      "As the original pioneer of the luxury safari, our wildlife adventures remain the most exhilarating in Africa.",
    image: "/deserts-and-oaises.png",
    slug: undefined,
  },
  {
    title: "Cruises",
    description:
      "From edge-of-the-map Expedition Cruises to enlightening voyages on the world's great rivers – always in five-star luxury.",
    image: "/insider3.png",
    slug: undefined,
  },
  {
    title: "Private Jet",
    description:
      "This is the ultimate way to travel – hopping between wonders with an unrivaled sense of freedom.",
    image: "/insider4.png",
    slug: undefined,
  },
]

const fallbackLocationsAr = [
  {
    title: "سفر خاص",
    description:
      "أينما أردت الذهاب، مهما أردت فعله – سيصنع خبراؤنا مغامرة أحلامك.",
    image: "/insider1.png",
    slug: undefined,
  },
  {
    title: "رحلات مجموعات صغيرة",
    description:
      "برامجنا المصحوبة بمرشدين تجمع مسافرين متشابهين يبحثون عن تجارب مشتركة.",
    image: "/insider2.png",
    slug: undefined,
  },
  {
    title: "سفاري",
    description:
      "كرائد أصلي للسفاري الفاخرة، تظل مغامراتنا البرية الأكثر إثارة في أفريقيا.",
    image: "/deserts-and-oaises.png",
    slug: undefined,
  },
  {
    title: "كروز",
    description:
      "من رحلات الاستكشاف البحرية إلى الرحلات المثرية على أعظم أنهار العالم – دائماً بفخامة خمس نجوم.",
    image: "/insider3.png",
    slug: undefined,
  },
  {
    title: "طائرة خاصة",
    description:
      "هذه هي الطريقة المثلى للسفر – التنقل بين العجائب بإحساس لا مثيل له بالحرية.",
    image: "/insider4.png",
    slug: undefined,
  },
]

export default function WhereToGo({
  destinations,
  locale = "en",
}: WhereToGoProps) {
  const t = useTranslations("whereToGo")
  const tCommon = useTranslations("common")
  const fallbackLocations =
    locale === "ar" ? fallbackLocationsAr : fallbackLocationsEn

  // Use Sanity data if available, otherwise fallback to static data
  const locations =
    destinations && destinations.length > 0
      ? destinations.map((dest) => ({
          title: localizedField(dest, "title", locale),
          description: localizedField(dest, "description", locale),
          image: dest.image
            ? urlForOptimized(dest.image, 1200)
            : "/insider1.png",
          video: dest.hoverVideo?.asset?.url,
          slug: dest.slug?.current,
        }))
      : fallbackLocations
  const [carouselApi, setCarouselApi] = useState<CarouselApi>()
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const INITIAL_COUNT = 6
  const hasMore = locations.length > INITIAL_COUNT
  const visibleLocations = expanded
    ? locations
    : locations.slice(0, INITIAL_COUNT)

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

  // Build adaptive grid rows based on card count
  function buildGridRows() {
    const count = visibleLocations.length
    if (count <= 3) {
      // Single row of up to 3 equal cards
      return (
        <div className={`grid gap-4 ${count === 1 ? "grid-cols-1" : count === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 md:grid-cols-3"}`}>
          {visibleLocations.map((location, index) => (
            <WobbleCard
              key={index}
              containerClassName="rounded-lg"
              className="h-full"
            >
              <LocationCard location={location} />
            </WobbleCard>
          ))}
        </div>
      )
    }
    if (count === 4) {
      // Bento grid: alternating wide and narrow cards
      return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {visibleLocations.map((location, index) => {
            const isWide = index === 0 || index === 3
            return (
              <div key={index} className={isWide ? "md:col-span-2" : "md:col-span-1"}>
                <WobbleCard
                  containerClassName="rounded-lg h-full"
                  className="h-full"
                >
                  <LocationCard location={location} isLarge={true} />
                </WobbleCard>
              </div>
            )
          })}
        </div>
      )
    }
    if (count === 5) {
      // 3 top + 2 bottom (original layout)
      return (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {visibleLocations.slice(0, 3).map((location, index) => (
              <WobbleCard
                key={index}
                containerClassName="rounded-lg"
                className="h-full"
              >
                <LocationCard location={location} />
              </WobbleCard>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleLocations.slice(3).map((location, index) => (
              <WobbleCard
                key={index + 3}
                containerClassName="rounded-lg"
                className="h-full"
              >
                <LocationCard location={location} isLarge />
              </WobbleCard>
            ))}
          </div>
        </>
      )
    }
    // 6+ cards: rows of 3
    const rows: typeof visibleLocations[] = []
    for (let i = 0; i < count; i += 3) {
      rows.push(visibleLocations.slice(i, i + 3))
    }
    return (
      <>
        {rows.map((row, rowIndex) => {
          const cols = row.length
          return (
            <div
              key={rowIndex}
              className={`grid gap-4 ${cols === 1 ? "grid-cols-1" : cols === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 md:grid-cols-3"}`}
            >
              {row.map((location, index) => (
                <WobbleCard
                  key={rowIndex * 3 + index}
                  containerClassName="rounded-lg"
                  className="h-full"
                >
                  <LocationCard location={location} isLarge={cols <= 2} />
                </WobbleCard>
              ))}
            </div>
          )
        })}
      </>
    )
  }

  return (
    <section
      id="where-to-go"
      className="relative px-4 py-8 md:px-8 md:py-20 overflow-visible"
    >
      <ScatteredCirclePatterns count={4} side="both" opacity={0.5} />
      <div className="relative z-20 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-16">
          <div className="flex flex-col gap-4">
            <span className="font-tagline text-sm text-muted-foreground">
              {t("label")}
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-card-foreground">
              {t("heading")}
            </h2>
            <p className="max-w-lg text-muted-foreground">{t("description")}</p>
          </div>
          <Link
            href="/destinations"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-brand-orange-solid px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-solid/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
          >
            {t("viewAll")}
            <ChevronRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>

        {/* Mobile Carousel */}
        <div className="block md:hidden">
          <Carousel
            setApi={setCarouselApi}
            opts={{
              dragFree: true,
            }}
          >
            <CarouselContent className="ms-0">
              {locations.map((location, index) => (
                <CarouselItem key={index} className="pe-4">
                  <WobbleCard
                    containerClassName="h-80 rounded-lg"
                    className="h-full"
                  >
                    <LocationCard location={location} />
                  </WobbleCard>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <div className="mt-4 flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <button
              onClick={() => carouselApi?.scrollPrev()}
              disabled={!canScrollPrev}
              className="hover:text-foreground transition-colors disabled:opacity-30"
              aria-label={tCommon("back")}
            >
              <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
            </button>
            <span className="tabular-nums font-medium">
              {tCommon("slideOf", { current: currentSlide + 1, total: locations.length })}
            </span>
            <button
              onClick={() => carouselApi?.scrollNext()}
              disabled={!canScrollNext}
              className="hover:text-foreground transition-colors disabled:opacity-30"
              aria-label={tCommon("continue")}
            >
              <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </div>

        {/* Desktop Grid Layout — adaptive for 3/4/5/6+ cards */}
        <div className="hidden md:flex flex-col gap-4">
          {buildGridRows()}

          {hasMore && (
            <div className="flex justify-center mt-4">
              <button
                onClick={() => setExpanded(!expanded)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
              >
                {expanded
                  ? tCommon("showLess")
                  : t("showAllDestinations", { count: locations.length })}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function LocationCard({
  location,
  isLarge = false,
}: {
  location: {
    title: string
    description: string
    image: string | any
    video?: string
    slug?: string
  }
  isLarge?: boolean
}) {
  const sizeClassName = isLarge ? "h-80 md:h-96" : "h-72 md:h-80"
  const {
    videoRef,
    isPlaying,
    play,
    pause,
    onVideoPlay,
    onVideoPause,
  } = useDestinationHoverVideo()

  const content = (
    <>
      {/* Background Image */}
      <Image
        src={location.image}
        alt={location.title}
        fill
        loading="lazy"
        className={`object-cover transition-all duration-500 group-hover:scale-105 ${isPlaying ? "opacity-0" : "opacity-100"}`}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
      {location.video && (
        <video
          ref={videoRef}
          src={location.video}
          poster={location.image}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onPlay={onVideoPlay}
          onPause={onVideoPause}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${isPlaying ? "opacity-100" : "opacity-0"}`}
        />
      )}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/45 to-black/10" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end gap-3 p-6 md:p-8">
        <h3 className="font-card-title text-start text-xl text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.5)] md:text-2xl lg:text-3xl">
          {location.title}
        </h3>

        <p className="text-start text-sm leading-relaxed text-white/90 md:text-base">
          {location.description}
        </p>
      </div>
    </>
  )

  // Without a slug there is nowhere to link to, so render a plain card
  if (!location.slug) {
    return (
      <div
        className={`relative block group overflow-hidden w-full h-full ${sizeClassName}`}
        onMouseEnter={play}
        onMouseLeave={pause}
      >
        {content}
      </div>
    )
  }

  return (
    <Link
      href={destinationHref(location.slug)}
      className={`relative block group cursor-pointer overflow-hidden w-full h-full ${sizeClassName}`}
      onMouseEnter={play}
      onMouseLeave={pause}
      onFocus={play}
      onBlur={pause}
    >
      {content}
    </Link>
  )
}
