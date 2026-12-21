"use client"
import { useState } from "react"
import { useTranslations } from "next-intl"
import { toast } from "sonner"
import { trackAnalyticsEvent } from "@/lib/analytics"

export default function NewsletterForm() {
  const t = useTranslations("footer")
  const [email, setEmail] = useState("")
  const [busy, setBusy] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      toast.error(t("newsletterError"))
      return
    }
    setBusy(true)
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      })
      if (!res.ok) throw new Error("failed")
      trackAnalyticsEvent("generate_lead", { form_location: "newsletter" })
      toast.success(t("newsletterSuccess"))
      setEmail("")
    } catch {
      toast.error(t("newsletterFailed"))
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-2" noValidate>
      <label htmlFor="newsletter-email" className="text-sm font-semibold">
        {t("newsletterTitle")}
      </label>
      <div className="flex gap-2">
        <input
          id="newsletter-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t("newsletterPlaceholder")}
          className="min-h-11 min-w-0 flex-1 rounded-md border border-white/30 bg-transparent px-3 text-sm text-white placeholder:text-white/50"
        />
        <button
          type="submit"
          disabled={busy}
          className="min-h-11 rounded-md bg-brand-orange-solid px-4 text-sm font-semibold text-white disabled:opacity-60"
        >
          {t("newsletterButton")}
        </button>
      </div>
    </form>
  )
}
