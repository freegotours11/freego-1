"use client"

import { useState } from "react"
import { Flame } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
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
  const t = useTranslations("bestSellersDrawer")
  const locale = useLocale()
  const isRtl = locale === "ar"

  if (bestSellers.length === 0) return null

  return (
    <>
      {/* Fixed floating button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 end-6 z-50 flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold sm:ps-4 sm:pe-5 sm:py-3 rounded-full shadow-lg transition-all hover:scale-105 hover:shadow-xl w-10 h-10 sm:w-auto sm:h-auto justify-center sm:justify-start"
        aria-label={t("heading")}
      >
        <Flame className="w-5 h-5" />
        <span className="hidden sm:inline text-sm">{t("heading")}</span>
      </button>

      {/* Slide-out sheet */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side={isRtl ? "left" : "right"} className="overflow-y-auto z-9999">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2 text-lg uppercase tracking-wider">
              <Flame className="w-5 h-5 text-yellow-500" />
              {t("heading")}
            </SheetTitle>
            <SheetDescription>
              {t("description")}
            </SheetDescription>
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
