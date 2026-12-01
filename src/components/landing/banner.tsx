"use client"

import { whatsappUrl } from "@/lib/contact"
import Image from "next/image"
import { LinkIcon } from "lucide-react"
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
  const ctaLink = siteSettings?.bannerCtaLink || whatsappUrl(siteSettings?.whatsappNumber)
  const isExternal = ctaLink.startsWith("http")

  return (
    <ContainerScroll className="h-[170vh]">
      <div className="sticky start-0 top-0 z-0 h-screen w-full px-4 md:px-8 py-20 overflow-hidden">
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
        <div className="absolute inset-0 bg-black/55 z-10" aria-hidden="true" />
        {/* CTA Content */}
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="text-center space-y-4 md:space-y-6 px-8">
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold text-white">
              {heading}
            </h2>
            <p className="text-sm md:text-lg text-white/90 max-w-xs sm:max-w-sm md:max-w-lg lg:max-w-2xl mx-auto">
              {description}
            </p>
            <Button
              variant="ghost"
              asChild
              className="p-6! rounded-lg! text-white font-semibold text-sm md:text-lg border border-white mt-4 md:mt-8"
            >
              <a
                href={ctaLink}
                {...(isExternal
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {ctaText}
                <LinkIcon className="w-4 h-4 ms-2 inline-block" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </ContainerScroll>
  )
}
