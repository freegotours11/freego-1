"use client"

import { useLocale } from "next-intl"
import { useRouter } from "next/navigation"

export default function LanguageToggle({ className }: { className?: string }) {
  const locale = useLocale()
  const router = useRouter()

  function switchLocale() {
    const next = locale === "ar" ? "en" : "ar"
    document.cookie = `locale=${next};path=/;max-age=31536000`
    router.refresh()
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
