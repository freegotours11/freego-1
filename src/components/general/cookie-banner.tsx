"use client"
import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"
import { updateConsent } from "@/lib/analytics"
import { Cookie } from "lucide-react"

const STORAGE_KEY = "fg_consent"

export default function CookieBanner() {
  const t = useTranslations("cookies")
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === "granted" || saved === "denied") return
    } catch {
      // storage blocked: still ask
    }
    // Small delay so the banner doesn't compete with the page's first paint.
    const timer = window.setTimeout(() => setVisible(true), 800)
    return () => window.clearTimeout(timer)
  }, [])

  function choose(granted: boolean) {
    try {
      localStorage.setItem(STORAGE_KEY, granted ? "granted" : "denied")
    } catch {
      // storage blocked: choice applies for this page view only
    }
    updateConsent(granted)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <section
      data-cookie-banner
      aria-label={t("title")}
      aria-live="polite"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-500 sm:inset-x-5 sm:bottom-5 max-lg:[body:has([data-sticky-wa])_&]:bottom-24"
    >
      {/* Same glass treatment as the floating navbar: translucent, blurred, soft shadow */}
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card/80 p-4 shadow-xl shadow-black/15 backdrop-blur-xl sm:flex-row sm:items-center sm:gap-6 sm:p-5">
        <div className="flex items-start gap-3 sm:flex-1">
          <span
            aria-hidden="true"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-orange/15 text-brand-orange"
          >
            <Cookie className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="font-semibold text-foreground">{t("title")}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-foreground/75">{t("message")}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0">
          <button
            type="button"
            onClick={() => choose(false)}
            className="min-h-11 rounded-full border border-foreground/20 bg-card/50 px-5 text-sm font-semibold text-foreground transition-colors hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
          >
            {t("decline")}
          </button>
          <button
            type="button"
            onClick={() => choose(true)}
            className="min-h-11 rounded-full bg-brand-orange-solid px-6 text-sm font-semibold text-white shadow-md shadow-brand-orange/25 transition-colors hover:bg-brand-orange-solid/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
          >
            {t("accept")}
          </button>
        </div>
      </div>
    </section>
  )
}
