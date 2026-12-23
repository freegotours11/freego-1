/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { DEFAULT_PHONE, whatsappUrl } from "@/lib/contact"
import { useEffect, useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"
import { MessageCircle } from "lucide-react"
import { urlForOptimized } from "@/lib/sanity/image"
import { ScatteredCirclePatterns } from "@/components/general/scattered-circle-patterns"
import { useTranslations } from "next-intl"
import { localizedArray, localizedField } from "@/lib/i18n/localized-field"

interface AboutUsData {
  heading?: string
  heading_ar?: string
  benefits?: string[]
  benefits_ar?: string[]
  ctaText?: string
  ctaText_ar?: string
  insiderImages?: any[]
  contactPhone?: string
  heading_es?: string
  heading_fr?: string
  heading_de?: string
  benefits_es?: string[]
  benefits_fr?: string[]
  benefits_de?: string[]
  ctaText_es?: string
  ctaText_fr?: string
  ctaText_de?: string
}

interface AboutUsProps {
  data?: AboutUsData | null
  locale?: string
}

// Fallback data if Sanity is not configured
const fallbackInsiderImages = [
  "/insider1.png",
  "/insider2.png",
  "/insider3.png",
  "/insider4.png",
  "/insider5.png",
  "/insider6.png",
  "/insider7.png",
  "/insider8.png",
]

const fallbackBenefitsEn = [
  "Let FreeGo take you on an extraordinary journey.",
  "We have been crafting unique travel experiences for more than a decade, serving diplomats, NGOs, and discerning travelers.",
  "Our unparalleled network of local experts can open every door and arrange the impossible across Egypt and beyond.",
  "Every FreeGo journey you book supports community and conservation initiatives, ensuring sustainable and responsible travel.",
  "Our dedicated support team provides 24/7 assistance so you can travel with confidence and peace of mind.",
]

const fallbackBenefitsAr = [
  "دع فريجو تأخذك في رحلة استثنائية.",
  "نصنع تجارب سفر فريدة منذ أكثر من عقد، نخدم الدبلوماسيين والمنظمات غير الحكومية والمسافرين المميزين.",
  "شبكتنا الفريدة من الخبراء المحليين تفتح كل الأبواب وتنظم المستحيل عبر مصر وما بعدها.",
  "كل رحلة تحجزها مع فريجو تدعم مبادرات المجتمع والحفاظ على البيئة، لضمان سفر مستدام ومسؤول.",
  "فريق الدعم المتخصص لدينا يوفر مساعدة على مدار الساعة لتسافر بثقة وراحة بال.",
]

export function AboutUs({ data, locale = "en" }: AboutUsProps) {
  const t = useTranslations("aboutUs")
  const isAr = locale === "ar"

  const fallbackBenefits =
    locale === "ar" ? fallbackBenefitsAr : fallbackBenefitsEn

  const localizedBenefits = data ? localizedArray<AboutUsData, string>(data, "benefits", locale) : []
  const benefits = localizedBenefits.length > 0 ? localizedBenefits : fallbackBenefits

  const heading = (data && localizedField(data, "heading", locale)) || t("heading")

  const ctaText = (data && localizedField(data, "ctaText", locale)) || t("cta")

  const insiderImages =
    data?.insiderImages && data.insiderImages.length > 0
      ? data.insiderImages.map((img) => urlForOptimized(img, 1200))
      : fallbackInsiderImages

  const [carouselApi, setCarouselApi] = useState<CarouselApi>()

  useEffect(() => {
    if (!carouselApi || insiderImages.length < 2) {
      return
    }

    const interval = setInterval(() => {
      carouselApi.scrollNext()
    }, 3000)

    return () => clearInterval(interval)
  }, [carouselApi, insiderImages.length])

  const contactPhone = data?.contactPhone || DEFAULT_PHONE
  return (
    <section
      id="about-us"
      className="relative isolate py-20 px-4 md:px-8 overflow-visible"    >
      <ScatteredCirclePatterns count={4} side="both" opacity={0.5} />
      {/* Two-Column Layout */}
      <div className="relative z-20 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-0">
        {/* Left Column - Text Content */}
        <div className="flex flex-col justify-between lg:pe-10">
          <div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl mb-8 md:mb-12 leading-tight text-card-foreground">
              {heading}
            </h2>
            <div className="space-y-6 md:space-y-8">
              {benefits.map((benefit, index) => (
             <p
                  key={index}
                  className={`${
                    isAr ? "text-lg md:text-2xl" : "text-lg md:text-xl"
                  } font-medium text-foreground/80 leading-relaxed`}
                >
                  {benefit}
                </p>
              ))}
            </div>
          </div>
          <div className="mt-8 md:mt-12">
            <Button
              size="lg"
              variant="outline"
              className="min-h-11 w-full rounded-full border-2 border-brand-green bg-transparent px-6 text-sm font-semibold text-brand-green transition-colors hover:bg-brand-green-solid hover:text-white md:w-auto md:text-base"
              asChild
            >
              <a
                href={whatsappUrl(contactPhone, t("whatsappMessage"))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center"
              >
                <MessageCircle className="h-5 w-5 me-2" />
                {ctaText}
              </a>
            </Button>
          </div>
        </div>

        {/* Right Column - Image Slider */}
        <div className="relative min-h-[500px] lg:min-h-0 h-full rounded-lg overflow-hidden">
          <Carousel
            opts={{
              loop: true,
              align: "start",
            }}
            setApi={setCarouselApi}
            // The viewport div (direct child) must fill the frame; as a flex item it collapsed to 0px width.
            className="absolute inset-0 h-full w-full [&>div]:h-full"
          >
            <CarouselContent className="h-full ms-0">
              {insiderImages.map((image, index) => (
                <CarouselItem
                  key={index}
                  className="h-full flex items-stretch p-0"
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={image}
                      alt={`FreeGo travel experience ${index + 1}`}
                      fill
                      sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, calc(100vw - 2rem)"
                      className="object-cover w-full h-full"
                      priority={index === 0}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="start-4! -translate-y-1/2! h-12 w-12 bg-white border-0 text-black hover:bg-white/90 shadow-lg z-10 rtl:rotate-180" />
            <CarouselNext className="end-4! -translate-y-1/2! h-12 w-12 bg-white border-0 text-black hover:bg-white/90 shadow-lg z-10 rtl:rotate-180" />
          </Carousel>
        </div>
      </div>
    </section>
  )
}
