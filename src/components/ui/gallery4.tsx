"use client"

import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Tag,
} from "lucide-react"
import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import { useTranslations } from "next-intl"
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import Image from "next/image"
import { Link } from "@/i18n/navigation"

export interface Gallery4Item {
  _id: string
  title: string
  description: string
  href: string
  image: string
  duration?: string
  category?: string
  destination?: string
}

export interface Gallery4Props {
  title?: string
  description?: string
  items: Gallery4Item[]
  headerClassName?: string
  headerTextClassName?: string
  ctaHref?: string
  ctaLabel?: string
}

const Gallery4 = ({
  title = "Case Studies",
  description = "Discover how leading companies and developers are leveraging modern web technologies to build exceptional digital experiences. These case studies showcase real-world applications and success stories.",
  items,
  headerClassName = "",
  headerTextClassName = "",
  ctaHref,
  ctaLabel,
}: Gallery4Props) => {
  const tDiscover = useTranslations("discover")
  const tCommon = useTranslations("common")
  const [carouselApi, setCarouselApi] = useState<CarouselApi>()
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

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
    <section className="lg:py-32 py-8 md:py-16">
      <div className={`${headerClassName} px-4 md:px-8`}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between lg:mb-16">
            <div className="flex flex-col gap-4">
              <span
                className={`font-tagline text-sm ${
                  headerTextClassName
                    ? "text-white/70"
                    : "text-muted-foreground"
                }`}
              >
                {tDiscover("label")}
              </span>
              <h2
                className={`font-display text-3xl md:text-4xl lg:text-5xl ${headerTextClassName || "text-card-foreground"}`}
              >
                {title}
              </h2>
              <p
                className={`max-w-lg ${
                  headerTextClassName
                    ? "text-white/80"
                    : "text-muted-foreground"
                }`}
              >
                {description}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {ctaHref && ctaLabel && (
                <Link
                  href={ctaHref}
                  className="me-2 inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-full bg-brand-orange-solid px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-solid/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
                >
                  {ctaLabel}
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </Link>
              )}
              <Button
                size="icon"
                variant="outline"
                onClick={() => {
                  carouselApi?.scrollPrev()
                }}
                disabled={!canScrollPrev}
                aria-label={tCommon("back")}
                className={`size-11 rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                  headerTextClassName
                    ? "border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
                    : "border-transparent bg-brand-green-solid text-white hover:bg-brand-green-solid/90 hover:text-white"
                }`}
              >
                <ArrowLeft className="size-4 md:size-5 rtl:rotate-180" />
              </Button>
              <Button
                size="icon"
                variant="outline"
                onClick={() => {
                  carouselApi?.scrollNext()
                }}
                disabled={!canScrollNext}
                aria-label={tCommon("continue")}
                className={`size-11 rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                  headerTextClassName
                    ? "border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
                    : "border-transparent bg-brand-green-solid text-white hover:bg-brand-green-solid/90 hover:text-white"
                }`}
              >
                <ArrowRight className="size-4 md:size-5 rtl:rotate-180" />
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full">
        <Carousel
          setApi={setCarouselApi}
          opts={{
            breakpoints: {
              "(max-width: 768px)": {
                dragFree: true,
              },
            },
          }}
        >
          {/* First card lines up with the section heading at every width. */}
          <CarouselContent className="ms-[calc(1rem-20px)] md:ms-[calc(2rem-20px)] xl:ms-[max(calc(2rem-20px),calc((100vw-80rem)/2-20px))]">
            {items.map((item) => (
              <CarouselItem
                key={item._id}
                className="max-w-[320px] ps-[20px] lg:max-w-[272px] xl:max-w-[260px]"
              >
                <Link href={item.href} className="group">
                  <div className="group relative h-full min-h-108 lg:min-h-96 max-w-full overflow-hidden md:aspect-5/4 lg:aspect-3/4 rounded-lg">
                    <Image
                      fill
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      sizes="(max-width: 1024px) 320px, 272px"
                      className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 h-full bg-linear-to-t from-black/90 via-black/45 to-transparent" />
                    <div className="absolute inset-0 h-full bg-linear-to-b from-black/30 via-transparent to-transparent" />
                    {/* Top badges */}
                    <div className="absolute inset-x-0 top-0 flex flex-wrap gap-1.5 p-3">
                      {item.category && (
                        <span className="inline-flex max-w-full items-center gap-1 rounded-sm border border-white/10 bg-black/45 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-md">
                          <Tag className="size-2.5" />
                          {item.category}
                        </span>
                      )}
                      {item.duration && (
                        <span className="inline-flex max-w-full items-center gap-1 rounded-sm border border-white/10 bg-black/45 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-md">
                          <Clock className="size-2.5" />
                          <bdi className="truncate" title={item.duration}>{item.duration}</bdi>
                        </span>
                      )}
                    </div>
                    <div className="absolute inset-x-0 bottom-0 flex flex-col items-start p-3 lg:p-3.5 text-white">
                      {item.destination && (
                        <div className="mb-1 flex items-center gap-1 text-xs text-brand-peach">
                          <MapPin className="size-3" />
                          <span>{item.destination}</span>
                        </div>
                      )}
                      <div className="font-card-title text-base lg:text-[15px] leading-tight">
                        {item.title}
                      </div>
                      <div className="mt-1.5 line-clamp-2 text-[13px] leading-snug text-white/85">
                        {item.description}
                      </div>
                      <div className="mt-3 flex items-center text-sm font-semibold opacity-90 transition-opacity group-hover:opacity-100">
                        {tCommon("readMore")}{" "}
                        <ArrowRight className="ms-1.5 size-3.5 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
                      </div>
                    </div>
                  </div>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <div className="mt-8 flex items-center justify-center gap-4 text-sm text-muted-foreground">
          <button
            onClick={() => carouselApi?.scrollPrev()}
            disabled={!canScrollPrev}
            className="hover:text-foreground transition-colors disabled:opacity-30"
            aria-label={tCommon("back")}
          >
            <ChevronLeft className="size-4 rtl:rotate-180" />
          </button>
          <span className="tabular-nums font-medium">
            {tCommon("slideOf", { current: currentSlide + 1, total: items.length })}
          </span>
          <button
            onClick={() => carouselApi?.scrollNext()}
            disabled={!canScrollNext}
            className="hover:text-foreground transition-colors disabled:opacity-30"
            aria-label={tCommon("continue")}
          >
            <ChevronRight className="size-4 rtl:rotate-180" />
          </button>
        </div>
      </div>
    </section>
  )
}

export { Gallery4 }
