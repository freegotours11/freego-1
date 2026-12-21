"use client"

import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"
import { ArrowUp } from "lucide-react"
import { cn } from "@/lib/utils"

/** Show the button once the visitor is this far down the page (px). */
const SHOW_AFTER = 600

/**
 * Round "back to top" button. On hover or keyboard focus it widens to show
 * its label next to the arrow. It sits above the other floating buttons:
 * the Best Sellers button on the home page and the WhatsApp bar on phones.
 */
export default function BackToTop() {
  const t = useTranslations("common")
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => setVisible(window.scrollY > SHOW_AFTER)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={t("backToTop")}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible || undefined}
      className={cn(
        "group fixed end-4 z-40 flex h-12 items-center overflow-hidden rounded-full bg-brand-green-solid text-white shadow-lg shadow-black/20 transition-all duration-300 hover:bg-brand-green-solid/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 sm:end-6",
        "bottom-[calc(env(safe-area-inset-bottom)+1rem)] sm:bottom-6",
        // Stack above the Best Sellers button (home page) and the WhatsApp bar (package pages, phones).
        "[body:has([data-best-sellers-button])_&]:bottom-[calc(env(safe-area-inset-bottom)+4.5rem)] sm:[body:has([data-best-sellers-button])_&]:bottom-[5.25rem]",
        "max-lg:[body:has([data-sticky-wa])_&]:bottom-24",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <span className="flex size-12 shrink-0 items-center justify-center">
        <ArrowUp aria-hidden="true" className="size-5" />
      </span>
      <span className="max-w-0 whitespace-nowrap pe-0 text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-40 group-hover:pe-5 group-hover:opacity-100 group-focus-visible:max-w-40 group-focus-visible:pe-5 group-focus-visible:opacity-100">
        {t("backToTop")}
      </span>
    </button>
  )
}
