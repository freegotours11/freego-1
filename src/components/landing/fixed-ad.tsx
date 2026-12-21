"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Link } from "@/i18n/navigation"
import { X } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { Button } from "@/components/ui/button"
import type { SiteSettings } from "@/lib/sanity/fetch"
import { urlFor } from "@/lib/sanity/image"
import { useTranslations } from "next-intl"
import { localizedField } from "@/lib/i18n/localized-field"

/** Set to true when the fixed ad should be shown again. */
const SHOW_FIXED_AD = false

interface FixedAdProps {
  siteSettings?: SiteSettings | null
  locale?: string
}

export default function FixedAd({ siteSettings, locale = "en" }: FixedAdProps) {
  const t = useTranslations("fixedAd")
  const isRtl = locale === "ar"
  const [isVisible, setIsVisible] = useState(false)

  const adImage = siteSettings?.adImage
    ? urlFor(siteSettings.adImage).url()
    : "/aswan.webp"
  const adTitle = siteSettings
    ? localizedField(siteSettings, "adTitle", locale) || t("title")
    : t("title")
  const adDescription = siteSettings
    ? localizedField(siteSettings, "adDescription", locale) || t("description")
    : t("description")
  const adCtaText = siteSettings
    ? localizedField(siteSettings, "adCtaText", locale) || t("cta")
    : t("cta")
  const adCtaLink = siteSettings?.adCtaLink || "#"

  useEffect(() => {
    if (!SHOW_FIXED_AD) return
    const adDismissed = localStorage.getItem("freego-ad-dismissed")
    if (!adDismissed) {
      const timer = setTimeout(() => {
        setIsVisible(true)
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleClose = () => {
    setIsVisible(false)
  }

  const slideX = isRtl ? 20 : -20

  if (!SHOW_FIXED_AD) return null

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: slideX }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: slideX }}
          transition={{ duration: 0.3 }}
          className="fixed start-2 md:start-4 top-1/2 -translate-y-1/2 z-50 w-[280px] sm:w-[320px] md:w-[380px] bg-card shadow-2xl overflow-hidden"
        >
          <button
            onClick={handleClose}
            className="absolute top-2 end-2 z-10 bg-card/90 hover:bg-card p-1.5 transition-colors shadow-sm"
            aria-label={t("closeAd")}
          >
            <X className="w-4 h-4 text-foreground/80" />
          </button>

          <div className="relative w-full h-[200px] md:h-[240px]">
            <Image
              src={adImage}
              alt={adTitle}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 320px, 380px"
            />
          </div>

          <div className="p-4 md:p-5 space-y-3">
            <h3 className="text-xl md:text-2xl font-bold text-foreground">
              {adTitle}
            </h3>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              {adDescription}
            </p>
            <div className="pt-2">
              <Button
                variant="default"
                className="w-full bg-[var(--brand-green)] hover:bg-[var(--brand-green)]/90 text-white"
                asChild
              >
                <Link href={adCtaLink}>{adCtaText}</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
