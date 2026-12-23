"use client"

import { useEffect, useId, useState } from "react"
import { ArrowUpRight, ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Link } from "@/i18n/navigation"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { useTranslations } from "next-intl"
import { localizedField } from "@/lib/i18n/localized-field"

interface Testimonial {
  _id: string
  name: string
  name_ar?: string
  content: string
  content_ar?: string
  rating: number
  country?: string
  date?: string
  source?: string
  sourceUrl?: string
}

interface CustomerReviewsProps {
  testimonials?: Testimonial[]
  locale?: string
}

export function CustomerReviews({ testimonials, locale = "en" }: CustomerReviewsProps) {
  const t = useTranslations("reviews")
  const [carouselApi, setCarouselApi] = useState<CarouselApi>()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  // Only real reviews from Sanity are shown; there is no placeholder fallback.
  const testimonialsData = (testimonials ?? []).map((testimonial) => ({
    name: localizedField(testimonial, "name", locale),
    content: localizedField(testimonial, "content", locale),
    rating: testimonial.rating || 0,
    details: [testimonial.country, testimonial.date && new Date(testimonial.date).toLocaleDateString(locale, { year: "numeric", month: "long", timeZone: "UTC" })].filter(Boolean).join(" · "),
    source: testimonial.source,
    sourceUrl: testimonial.sourceUrl,
  }))

  useEffect(() => {
    if (!carouselApi) return

    const updateSelection = () => {
      setCurrentSlide(carouselApi.selectedScrollSnap())
      setCanScrollPrev(carouselApi.canScrollPrev())
      setCanScrollNext(carouselApi.canScrollNext())
    }

    updateSelection()
    carouselApi.on("select", updateSelection)
    carouselApi.on("reInit", updateSelection)
    return () => {
      carouselApi.off("select", updateSelection)
      carouselApi.off("reInit", updateSelection)
    }
  }, [carouselApi])

  if (testimonialsData.length === 0) return null

  return (
    <section id="customer-reviews" className="relative">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/aswan.webp')",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 py-14 md:px-8 md:py-20">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="mb-8 flex flex-col gap-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex max-w-2xl flex-col gap-3">
              <span className="font-tagline text-sm text-brand-peach">
                {t("label")}
              </span>
              <h2 className="font-display text-3xl leading-tight text-white md:text-4xl lg:text-5xl">
                {t("heading")}
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-white/80 md:text-base">
                {t("description")}
              </p>
            </div>
            <div className="shrink-0">
              <Button
                asChild
                className="min-h-11 rounded-full border border-white/30 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-foreground"
              >
                <Link href="/reviews">
                  {t("viewAllReviews")}
                  <ArrowUpRight aria-hidden="true" className="ms-2 size-4 rtl:rotate-[-90deg]" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="md:hidden">
            <Carousel
              setApi={setCarouselApi}
              opts={{ align: "start", dragFree: true }}
            >
              <CarouselContent className="ms-0">
                {testimonialsData.map((testimonial, index) => (
                  <CarouselItem
                    key={`${testimonial.name}-${index}`}
                    className="basis-[92%] pe-4 sm:basis-[78%]"
                  >
                    <ReviewCard testimonial={testimonial} />
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
            {testimonialsData.length > 1 && (
              <div className="mt-4 flex items-center justify-center gap-3 text-sm text-white/75">
                <button
                  type="button"
                  onClick={() => carouselApi?.scrollPrev()}
                  disabled={!canScrollPrev}
                  aria-label={t("previousReview")}
                  className="inline-flex size-10 items-center justify-center rounded-md border border-white/25 bg-black/20 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-peach disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft aria-hidden="true" className="size-4 rtl:rotate-180" />
                </button>
                <span className="min-w-20 text-center tabular-nums" aria-live="polite">
                  {t("reviewPosition", {
                    current: currentSlide + 1,
                    total: testimonialsData.length,
                  })}
                </span>
                <button
                  type="button"
                  onClick={() => carouselApi?.scrollNext()}
                  disabled={!canScrollNext}
                  aria-label={t("nextReview")}
                  className="inline-flex size-10 items-center justify-center rounded-md border border-white/25 bg-black/20 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-peach disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight aria-hidden="true" className="size-4 rtl:rotate-180" />
                </button>
              </div>
            )}
          </div>

          {/* Columns follow the number of reviews, so a short list never leaves an empty column. */}
          <div
            className={`hidden gap-5 md:grid ${
              testimonialsData.length === 1
                ? "max-w-2xl grid-cols-1"
                : testimonialsData.length === 2
                  ? "grid-cols-2"
                  : "grid-cols-2 xl:grid-cols-3"
            }`}
          >
            {testimonialsData.map((testimonial, index) => (
              <ReviewCard
                key={`${testimonial.name}-${index}`}
                testimonial={testimonial}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ReviewCard({
  testimonial,
}: {
  testimonial: { name: string; content: string; rating: number; details: string; source?: string; sourceUrl?: string }
}) {
  const t = useTranslations("reviews")
  const rating = Math.min(5, Math.max(0, Math.round(testimonial.rating)))

  return (
    <article className="flex h-full flex-col rounded-lg border border-white/15 bg-black/35 p-5 shadow-lg shadow-black/10 backdrop-blur-sm sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <Quote aria-hidden="true" className="size-6 text-brand-peach" />
        {rating > 0 && <StarRating rating={rating} label={t("ratingLabel", { rating })} />}
      </div>
      <blockquote className="line-clamp-6 text-sm leading-6 text-white/85 md:text-base md:leading-7">
        {testimonial.content}
      </blockquote>
      <footer className="mt-auto pt-5">
        <p className="border-t border-white/15 pt-4 text-sm font-semibold text-white">
          {testimonial.name}
          {testimonial.details && <span className="font-normal text-white/70"> · {testimonial.details}</span>}
          {testimonial.sourceUrl && (
            <a href={testimonial.sourceUrl} target="_blank" rel="noopener noreferrer" className="ms-2 font-normal underline">
              {testimonial.source || "↗"}
            </a>
          )}
        </p>
      </footer>
    </article>
  )
}

// Lucide's star outline. The five stars share one <svg> and one path through <use>,
// instead of five separate icons per review card (and every card is rendered twice).
const STAR_PATH =
  "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"

function StarRating({ rating, label }: { rating: number; label: string }) {
  const id = useId()
  // 16px stars with a 4px gap, like the former `flex gap-1` row of size-4 icons:
  // in 24-unit icon space that is a 6-unit gap, so each star starts 30 units apart.
  return (
    <div className="flex" aria-label={label}>
      <svg
        aria-hidden="true"
        viewBox="0 0 144 24"
        className="h-4 w-24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <defs>
          <path id={id} d={STAR_PATH} />
        </defs>
        {Array.from({ length: 5 }, (_, index) => (
          <use
            key={index}
            href={`#${id}`}
            x={index * 30}
            className={
              index < rating ? "fill-brand-peach text-brand-peach" : "fill-transparent text-white/30"
            }
          />
        ))}
      </svg>
    </div>
  )
}
