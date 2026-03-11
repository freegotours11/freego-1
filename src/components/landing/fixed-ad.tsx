"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { X } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { Button } from "@/components/ui/button"
import type { SiteSettings } from "@/lib/sanity/fetch"
import { urlFor } from "@/lib/sanity/image"

interface FixedAdProps {
  siteSettings?: SiteSettings | null
}

export default function FixedAd({ siteSettings }: FixedAdProps) {
  const [isVisible, setIsVisible] = useState(false)

  const adImage = siteSettings?.adImage
    ? urlFor(siteSettings.adImage).url()
    : "/aswan.png"
  const adTitle = siteSettings?.adTitle || "Aswan: Where History Flows"
  const adDescription =
    siteSettings?.adDescription ||
    "Immerse yourself in the Jewel of the South. Witness majestic temples, soar above the Nile at dawn, and embrace the timeless magic of Egypt\u2019s most serene city."
  const adCtaText = siteSettings?.adCtaText || "Read More"
  const adCtaLink = siteSettings?.adCtaLink || "#"

  useEffect(() => {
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

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="fixed left-2 md:left-4 top-1/2 -translate-y-1/2 z-50 w-[280px] sm:w-[320px] md:w-[380px] bg-white shadow-2xl overflow-hidden"
        >
          <button
            onClick={handleClose}
            className="absolute top-2 right-2 z-10 bg-white/90 hover:bg-white p-1.5 transition-colors shadow-sm"
            aria-label="Close ad"
          >
            <X className="w-4 h-4 text-gray-700" />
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
            <h3 className="text-xl md:text-2xl font-bold text-gray-900">
              {adTitle}
            </h3>
            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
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
