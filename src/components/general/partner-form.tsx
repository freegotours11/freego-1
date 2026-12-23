"use client"
import { useState } from "react"
import { useTranslations } from "next-intl"
import RecaptchaCheckbox from "@/components/general/recaptcha-checkbox"
import { trackAnalyticsEvent } from "@/lib/analytics"

const FIELDS = [
  { key: "company", type: "text", required: true, auto: "organization" },
  { key: "name", type: "text", required: true, auto: "name" },
  { key: "email", type: "email", required: true, auto: "email" },
  { key: "whatsapp", type: "tel", required: false, auto: "tel" },
  { key: "country", type: "text", required: false, auto: "country-name" },
  { key: "services", type: "text", required: false, auto: "off" },
] as const

const inputClass = "min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-base"

export default function PartnerForm() {
  const t = useTranslations("partnerPage")
  const [token, setToken] = useState<string | null>(null)
  const [reset, setReset] = useState(0)
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle")

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!token) return
    setState("sending")
    const data = Object.fromEntries(new FormData(e.currentTarget))
    delete data["g-recaptcha-response"]
    const ok = await fetch("/api/partner", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, recaptchaToken: token }),
    })
      .then((r) => r.ok)
      .catch(() => false)
    setState(ok ? "sent" : "error")
    if (ok) trackAnalyticsEvent("generate_lead", { lead_type: "partner", form_location: "tour_operators" })
    else {
      setToken(null)
      setReset((n) => n + 1)
    }
  }

  if (state === "sent") return <p role="status" className="rounded-xl bg-accent/50 p-5">{t("sent")}</p>

  return (
    <form onSubmit={submit} className="space-y-4">
      {FIELDS.map((f) => (
        <label key={f.key} className="block text-sm font-medium">
          {t(f.key)}
          <input name={f.key} type={f.type} required={f.required} autoComplete={f.auto} maxLength={200} className={inputClass} />
        </label>
      ))}
      <label className="block text-sm font-medium">
        {t("message")}
        <textarea name="message" rows={4} maxLength={2000} className={inputClass} />
      </label>
      <input name="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <RecaptchaCheckbox onChange={setToken} resetSignal={reset} />
      {state === "error" && <p role="alert" className="text-sm text-red-700">{t("error")}</p>}
      <button type="submit" disabled={!token || state === "sending"} className="min-h-12 w-full rounded-full bg-brand-orange-solid font-semibold text-white disabled:opacity-50">
        {t("send")}
      </button>
    </form>
  )
}
