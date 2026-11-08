"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight, ChevronLeft, ChevronRight, Quote, Star } from "lucide-react"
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
}

interface CustomerReviewsProps {
  testimonials?: Testimonial[]
  locale?: string
}

// Fallback data if Sanity is not configured
const fallbackTestimonials = [
  {
    name: "EXCEPTIONAL SERVICE",
    content:
      "For six decades we have been refining the art of travel. Today we are the world's leading luxury travel company, crafting ever-more experiential journeys and taking guests to the earth's wildest frontiers on all seven continents.",
    rating: 5,
  },
  {
    name: "ALWAYS SUPPORTED",
    content:
      'Behind every FreeGo journey is an international support system of more than 3,000 staff, in over 65 offices and 40 countries. Our on-the-ground "guardian angels" provide 24/7 support, and are there to hold your hand whenever you need it, so you can travel with confidence.',
    rating: 5,
  },
  {
    name: "AMAZING GUIDES",
    content:
      "For all the world's infinite wonders, it is our people that guests remember most. Our experts, from polar explorers to well-connected local guides, will open doors to reveal hidden treasures and bring their spark, knowledge, and care to make every FreeGo journey remarkable.",
    rating: 5,
  },
  {
    name: "MAKING AN IMPACT",
    content:
      "We are committed to making travel a force for good. Every trip you book with us supports FreeGo Philanthropy initiatives, positively impacting communities and conservation efforts in the places where we travel.",
    rating: 5,
  },
]

export function CustomerReviews({ testimonials, locale = "en" }: CustomerReviewsProps) {
  const t = useTranslations("reviews")
  const [carouselApi, setCarouselApi] = useState<CarouselApi>()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  // Use Sanity data if available, otherwise fallback to static data
  const testimonialsData =
    testimonials && testimonials.length > 0
      ? testimonials.map((testimonial) => ({
          name: localizedField(testimonial, "name", locale),
          content: localizedField(testimonial, "content", locale),
          rating: testimonial.rating || 5,
        }))
      : fallbackTestimonials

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

  return (
    <section id="customer-reviews" className="relative">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/aswan.png')",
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
                className="min-h-11 rounded-md border border-white/30 bg-white/10 px-4 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-foreground"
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

          <div className="hidden gap-5 md:grid md:grid-cols-2 xl:grid-cols-3">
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
  testimonial: { name: string; content: string; rating: number }
}) {
  const t = useTranslations("reviews")
  const rating = Math.min(5, Math.max(0, Math.round(testimonial.rating)))

  return (
    <article className="flex h-full min-h-72 flex-col rounded-lg border border-white/15 bg-black/35 p-5 shadow-lg shadow-black/10 backdrop-blur-sm sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <Quote aria-hidden="true" className="size-6 text-brand-peach" />
        <div
          className="flex gap-1"
          aria-label={t("ratingLabel", { rating })}
        >
          {Array.from({ length: 5 }, (_, index) => (
            <Star
              key={index}
              aria-hidden="true"
              className={`size-4 ${
                index < rating
                  ? "fill-brand-peach text-brand-peach"
                  : "fill-transparent text-white/30"
              }`}
            />
          ))}
        </div>
      </div>
      <blockquote className="line-clamp-6 text-sm leading-6 text-white/85 md:text-base md:leading-7">
        {testimonial.content}
      </blockquote>
      <footer className="mt-auto pt-5">
        <p className="border-t border-white/15 pt-4 text-sm font-semibold text-white">
          {testimonial.name}
        </p>
      </footer>
    </article>
  )
}
