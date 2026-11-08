"use client"

import { useLocale } from "next-intl"

export default function LanguageToggle({ className }: { className?: string }) {
  const locale = useLocale()

  function switchLocale() {
    const next = locale === "ar" ? "en" : "ar"
    const pathname =
      window.location.pathname.replace(/^\/(?:en|ar)(?=\/|$)/, "") || "/"
    const localizedPath =
      pathname === "/" ? `/${next}` : `/${next}${pathname}`

    window.location.assign(
      `${localizedPath}${window.location.search}${window.location.hash}`,
    )
  }

  return (
    <button
      onClick={switchLocale}
      className={className}
      aria-label={locale === "ar" ? "Switch to English" : "التبديل إلى العربية"}
    >
      {locale === "en" ? "AR" : "EN"}
    </button>
  )
}
