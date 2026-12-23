"use client"

import { whatsappUrl } from "@/lib/contact"
import Image from "next/image"
import { ArrowRight, MessageCircle } from "lucide-react"
import {
  BentoCell,
  BentoGrid,
  ContainerScroll,
} from "@/components/ui/hero-gallery-scroll-animation"
import { Button } from "@/components/ui/button"
import type { SiteSettings } from "@/lib/sanity/fetch"
import { urlFor } from "@/lib/sanity/image"
import { useTranslations } from "next-intl"
import { localizedField } from "@/lib/i18n/localized-field"

const FALLBACK_IMAGES = [
  "/banner1.jpeg",
  "/banner4.jpg",
  "/banner6.jpg",
  "/banner2.jpg",
  "/banner5.jpg",
]

interface BannerProps {
  siteSettings?: SiteSettings | null
  locale?: string
}

export default function Banner({ siteSettings, locale = "en" }: BannerProps) {
  const t = useTranslations("banner")

  const images =
    siteSettings?.bannerImages && siteSettings.bannerImages.length > 0
      ? siteSettings.bannerImages.map((img) => urlFor(img).url())
      : FALLBACK_IMAGES

  const heading = siteSettings
    ? localizedField(siteSettings, "bannerHeading", locale) || t("heading")
    : t("heading")
  const description = siteSettings
    ? localizedField(siteSettings, "bannerDescription", locale) ||
      t("description")
    : t("description")
  const ctaText = siteSettings
    ? localizedField(siteSettings, "bannerCtaText", locale) || t("cta")
    : t("cta")
  const ctaLink = siteSettings?.bannerCtaLink || whatsappUrl(siteSettings?.whatsappNumber, t("whatsappMessage"))
  const isExternal = ctaLink.startsWith("http")
  const isWhatsapp = /wa\.me|whatsapp/i.test(ctaLink)

  return (
    <ContainerScroll className="h-[170vh]">
      <div className="sticky start-0 top-0 z-0 h-screen w-full overflow-hidden bg-neutral-950 px-4 py-20 md:px-8">
        <div className="max-w-7xl mx-auto h-full">
          <BentoGrid className="h-full gap-2 overflow-hidden">
            {images.map((imageUrl, index) => (
              <BentoCell
                key={index}
                className="relative overflow-hidden shadow-xl shadow-[var(--brand-green)]/10 rounded-lg"
              >
                <Image
                  className="size-full object-cover object-center"
                  src={imageUrl}
                  alt={`Travel destination ${index + 1}`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </BentoCell>
            ))}
          </BentoGrid>
        </div>
        {/* Dark overlay for text contrast */}
        <div className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.55)_55%,rgba(0,0,0,0.4)_100%)]" aria-hidden="true" />
        {/* CTA Content */}
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="text-center space-y-4 md:space-y-6 px-8">
            <h2 className="font-display text-3xl text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.6)] md:text-5xl lg:text-7xl">
              {heading}
            </h2>
            <p className="text-base md:text-lg text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.7)] max-w-xs sm:max-w-sm md:max-w-lg lg:max-w-2xl mx-auto">
              {description}
            </p>
            <Button
              asChild
              className="mt-4 min-h-12 rounded-full bg-brand-orange-solid px-7 text-sm font-semibold text-white shadow-lg shadow-black/30 hover:bg-brand-orange-solid/90 md:mt-8 md:text-base"
            >
              <a
                href={ctaLink}
                {...(isExternal
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {isWhatsapp && <MessageCircle aria-hidden="true" className="me-2 size-5" />}
                {ctaText}
                {!isWhatsapp && <ArrowRight aria-hidden="true" className="ms-2 size-4 rtl:rotate-180" />}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </ContainerScroll>
  )
}
