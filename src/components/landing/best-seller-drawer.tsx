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

interface BestSellerDrawerProps {
  bestSellers: Package[]
}

export default function BestSellerDrawer({
  bestSellers,
}: BestSellerDrawerProps) {
  const [open, setOpen] = useState(false)

  if (bestSellers.length === 0) return null

  return (
    <>
      {/* Fixed floating button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold sm:pl-4 sm:pr-5 sm:py-3 rounded-full shadow-lg transition-all hover:scale-105 hover:shadow-xl w-10 h-10 sm:w-auto sm:h-auto justify-center sm:justify-start"
        aria-label="View best sellers"
      >
        <Flame className="w-5 h-5" />
        <span className="hidden sm:inline text-sm">Best Sellers</span>
      </button>

      {/* Slide-out sheet */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="overflow-y-auto z-9999">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2 text-lg uppercase tracking-wider">
              <Flame className="w-5 h-5 text-yellow-500" />
              Best Sellers
            </SheetTitle>
            <SheetDescription>
              Our most popular travel packages
            </SheetDescription>
          </SheetHeader>

          <div className="flex flex-col gap-4 px-4 pb-6">
            {bestSellers.slice(0, 10).map((item) => (
              <BestSellerCard key={item._id} item={item} />
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
