"use client"

import { useEffect, useState } from "react"
import { Flame } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { AnimatedFireIcon } from "@/components/ui/animated-fire-icon"
import { BestSellerCard } from "@/components/general/best-seller-card"
import type { Package } from "@/lib/sanity/fetch"
import { useTranslations, useLocale } from "next-intl"

interface BestSellerDrawerProps {
  bestSellers: Package[]
  locale?: string
}

export default function BestSellerDrawer({
  bestSellers,
}: BestSellerDrawerProps) {
  const [open, setOpen] = useState(false)
  // Step out of the way once the footer is on screen, so it never covers it.
  const [footerInView, setFooterInView] = useState(false)

  useEffect(() => {
    const footer = document.getElementById("site-footer")
    if (!footer || !("IntersectionObserver" in window)) return
    const observer = new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting))
    observer.observe(footer)
    return () => observer.disconnect()
  }, [])
  const t = useTranslations("bestSellersDrawer")
  const locale = useLocale()
  const isRtl = locale === "ar"
  const shouldReduceMotion = useReducedMotion()

  if (bestSellers.length === 0) return null

  return (
    <>
      {/* Fixed floating button */}
      <motion.div
        className={`fixed bottom-[calc(env(safe-area-inset-bottom)+1rem)] end-4 z-50 sm:bottom-6 sm:end-6 ${footerInView ? "pointer-events-none" : ""}`}
        aria-hidden={footerInView || undefined}
        data-best-sellers-button
        initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.8 }}
        animate={{
          // Motion owns the inline opacity, so hiding over the footer happens here.
          opacity: footerInView ? 0 : 1,
          scale: open || shouldReduceMotion ? 1 : [1, 1.05, 1],
        }}
        transition={{
          opacity: { duration: 0.3 },
          scale: open || shouldReduceMotion
            ? { duration: 0.2 }
            : {
                duration: 0.5,
                repeat: Infinity,
                repeatDelay: 7.5,
                ease: "easeInOut",
              },
        }}
      >
        <button
          onClick={() => setOpen(true)}
          className="relative flex size-12 items-center justify-center gap-2 rounded-full bg-brand-green-solid font-semibold text-white shadow-lg shadow-black/20 transition-colors hover:bg-brand-green-solid/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-green sm:size-auto sm:min-h-12 sm:px-5 sm:py-2.5"
          aria-label={t("heading")}
          aria-haspopup="dialog"
          aria-expanded={open}
        >
          <AnimatedFireIcon size={28} />
          <span className="hidden whitespace-nowrap text-sm sm:inline">{t("heading")}</span>
        </button>
      </motion.div>

      {/* Slide-out sheet */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side={isRtl ? "left" : "right"}
          className="overflow-y-auto z-9999"
        >
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2 text-lg uppercase tracking-wider">
              <Flame className="w-5 h-5 text-red-500" />
              {t("heading")}
            </SheetTitle>
            <SheetDescription>{t("description")}</SheetDescription>
          </SheetHeader>

          <div className="flex flex-col gap-4 px-4 pb-6">
            {bestSellers.slice(0, 10).map((item) => (
              <BestSellerCard key={item._id} item={item} locale={locale} />
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
