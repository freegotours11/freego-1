"use client"

import { Star } from "lucide-react"
import { Button } from "@/components/ui/button"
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

  // Use Sanity data if available, otherwise fallback to static data
  const testimonialsData =
    testimonials && testimonials.length > 0
      ? testimonials.map((testimonial) => ({
          name: localizedField(testimonial, "name", locale),
          content: localizedField(testimonial, "content", locale),
          rating: testimonial.rating || 5,
        }))
      : fallbackTestimonials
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
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 md:px-8 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-16 md:mb-20">
            <div className="flex flex-col gap-4">
              <span className="text-sm font-medium uppercase tracking-wider text-white/70">
                {t("label")}
              </span>
              <h2 className="text-3xl font-serif md:text-4xl lg:text-5xl text-white">
                {t("heading")}
              </h2>
              <p className="text-sm md:text-base text-white/80 leading-relaxed">
                {t("description")}
              </p>
            </div>
            <div className="md:pt-8">
              <Button
                asChild
                variant="outline"
                className="border-white text-white bg-transparent hover:bg-white hover:text-black transition-colors uppercase tracking-wider font-semibold px-8 py-6"
              >
                <a href="#about-us">{t("readOurStory")}</a>
              </Button>
            </div>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {testimonialsData.map((testimonial, index) => (
              <div key={index} className="flex flex-col gap-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                  {testimonial.name}
                </h3>
                <p className="text-sm md:text-base text-white/80 leading-relaxed">
                  {testimonial.content}
                </p>
                {/* Star Rating */}
                <div className="flex gap-1 mt-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < testimonial.rating
                          ? "fill-brand-peach text-brand-peach"
                          : "fill-transparent text-white/30"
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
