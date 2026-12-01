"use client"
import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"
import { updateConsent } from "@/lib/analytics"

const STORAGE_KEY = "fg_consent"

export default function CookieBanner() {
  const t = useTranslations("cookies")
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved !== "granted" && saved !== "denied") setVisible(true)
    } catch {
      setVisible(true)
    }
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
    <div
      role="dialog"
      aria-label={t("title")}
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl rounded-xl border border-border bg-background p-4 shadow-xl sm:p-5 max-lg:bottom-24"
    >
      <p className="text-sm text-muted-foreground">
        {t("message")}
      </p>
      <div className="mt-3 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={() => choose(false)}
          className="min-h-11 rounded-md border border-border px-4 text-sm font-semibold"
        >
          {t("decline")}
        </button>
        <button
          type="button"
          onClick={() => choose(true)}
          className="min-h-11 rounded-md bg-brand-orange px-5 text-sm font-semibold text-white"
        >
          {t("accept")}
        </button>
      </div>
    </div>
  )
}
