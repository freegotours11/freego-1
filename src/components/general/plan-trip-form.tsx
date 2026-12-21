"use client"
import React, { useState } from "react"
import { useLocale, useTranslations } from "next-intl"
import { Minus, Plus, Check, Loader2, CalendarDays } from "lucide-react"
import { ar as arLocale, enUS } from "date-fns/locale"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { COUNTRIES } from "@/data/countries"
import { toast } from "sonner"
import RecaptchaCheckbox from "@/components/general/recaptcha-checkbox"
import {
  trackAnalyticsEvent,
  type AnalyticsEventParams,
} from "@/lib/analytics"

export interface PlanTripDestinationOption {
  slug: string
  label: string
}

interface PlanTripFormProps {
  variant?: "page" | "dialog" | "compact"
  destinations?: PlanTripDestinationOption[]
  preselectedSlug?: string
  defaultRequirements?: string
  analyticsContext?: AnalyticsEventParams
  /** Hide the navy header (e.g. when the dialog already shows one). */
  hideHeader?: boolean
}

/** "2026-12-24" <-> Date, in local time (a plain date has no time zone). */
function parseIsoDate(value: string) {
  if (!value) return undefined
  const [y, m, d] = value.split("-").map(Number)
  return new Date(y, m - 1, d)
}
function toIsoDate(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0")
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

/**
 * Date picker shown in the page's language (the browser's own date input
 * always follows the visitor's browser language, e.g. mm/dd/yyyy on an Arabic page).
 */
function DateField({
  id,
  value,
  onChange,
  min,
  locale,
  placeholder,
  invalid,
}: {
  id: string
  value: string
  onChange: (value: string) => void
  min?: string
  locale: string
  placeholder: string
  invalid?: boolean
}) {
  const [open, setOpen] = useState(false)
  const selected = parseIsoDate(value)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const minDate = parseIsoDate(min ?? "") ?? today
  const label = selected
    ? new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(selected)
    : placeholder

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          id={id}
          type="button"
          aria-invalid={invalid || undefined}
          className={cn(
            "flex w-full items-center justify-between gap-2 rounded-md border border-border bg-background px-3.5 py-2.5 text-start text-sm transition-colors hover:border-brand-orange/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/40",
            !selected && "text-muted-foreground",
            invalid && "border-red-400",
          )}
        >
          <span>{label}</span>
          <CalendarDays aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="z-[10000] w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={selected}
          defaultMonth={selected ?? minDate}
          disabled={{ before: minDate }}
          locale={locale === "ar" ? arLocale : enUS}
          dir={locale === "ar" ? "rtl" : "ltr"}
          onSelect={(date) => {
            if (!date) return
            onChange(toIsoDate(date))
            setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

function Counter({
  label,
  sub,
  value,
  onChange,
  min = 0,
}: {
  label: string
  sub: string
  value: number
  onChange: (v: number) => void
  min?: number
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="leading-tight">
        <p className="font-semibold text-brand-green">{label}</p>
        <p className="text-xs text-muted-foreground">{sub}</p>
      </div>
      <div className="flex items-center gap-3 rounded-lg border border-border px-2 py-1.5">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label="decrease"
          className="w-8 h-8 rounded-md bg-brand-orange-solid text-white flex items-center justify-center disabled:opacity-40 hover:bg-brand-orange-solid/90 transition-colors"
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className="w-6 text-center font-semibold tabular-nums">{value}</span>
        <button
          type="button"
          onClick={() => onChange(value + 1)}
          aria-label="increase"
          className="w-8 h-8 rounded-md bg-brand-orange-solid text-white flex items-center justify-center hover:bg-brand-orange-solid/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export default function PlanTripForm({
  variant = "page",
  destinations = [],
  preselectedSlug,
  defaultRequirements = "",
  hideHeader = false,
  analyticsContext,
}: PlanTripFormProps) {
  const t = useTranslations("planTrip")
  const locale = useLocale()

  const [selected, setSelected] = useState<string[]>(
    preselectedSlug ? [preselectedSlug] : [],
  )
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [nationality, setNationality] = useState("")
  const [code, setCode] = useState("")
  const [mobile, setMobile] = useState("")
  const [from, setFrom] = useState("")
  const [to, setTo] = useState("")
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [infants, setInfants] = useState(0)
  const [requirements, setRequirements] = useState(defaultRequirements)
  const [website, setWebsite] = useState("")
  const [touched, setTouched] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [captchaToken, setCaptchaToken] = useState<string | null>(null)
  const [captchaReset, setCaptchaReset] = useState(0)

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const nameValid = name.trim().length > 0
  const fromValid = from.trim().length > 0
  const isValid = nameValid && emailValid && fromValid

  function toggleDest(slug: string) {
    setSelected((s) => (s.includes(slug) ? s.filter((x) => x !== slug) : [...s, slug]))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setTouched(true)
    if (!isValid || !captchaToken) return

    const destLabels = selected
      .map((slug) => destinations.find((d) => d.slug === slug)?.label || slug)
      .join(", ")

    setLoading(true)
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          nationality,
          code,
          mobile,
          destinations: destLabels || null,
          from,
          to,
          adults,
          children,
          infants,
          requirements,
          website,
          recaptchaToken: captchaToken,
        }),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || "Failed to send booking")
      }

      setSubmitted(true)
      if (analyticsContext) {
        trackAnalyticsEvent("generate_lead", analyticsContext)
      }
      toast.success(t("successMessage"))
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : t("errorMessage"),
      )
    } finally {
      // A reCAPTCHA token works only once, so the visitor ticks it again after a failure.
      setCaptchaToken(null)
      setCaptchaReset((n) => n + 1)
      setLoading(false)
    }
  }

  const inputCls =
    "w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-orange/40"

  if (submitted) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center gap-4 overflow-hidden rounded-xl border border-border bg-card p-10 text-center",
          variant === "dialog" && "border-0 rounded-none",
        )}
      >
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
          <Check className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="font-display text-xl md:text-2xl text-brand-green">
          {t("successTitle")}
        </h3>
        <p className="text-muted-foreground max-w-sm">
          {t("successMessage")}
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "flex flex-col overflow-hidden rounded-xl border border-border bg-card",
        variant === "dialog" && "border-0 rounded-none",
      )}
    >
      {!hideHeader && (
        <div className="bg-brand-green-solid text-white text-center py-4 px-5">
          <h3 className="font-display text-xl md:text-2xl">{t("headerTitle")}</h3>
        </div>
      )}

      <div className="flex flex-col gap-3.5 p-5">
        {/* Dynamic destinations */}
        {destinations.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-brand-green mb-2">
              {t("whereToGo")}
            </label>
            <div className="flex flex-wrap gap-2">
              {destinations.map((d) => {
                const active = selected.includes(d.slug)
                return (
                  <button
                    key={d.slug}
                    type="button"
                    onClick={() => toggleDest(d.slug)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-colors",
                      active
                        ? "bg-brand-orange-solid text-white border-brand-orange"
                        : "border-border hover:border-brand-orange/50",
                    )}
                  >
                    {active && <Check className="w-3.5 h-3.5" />}
                    {d.label}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Name */}
        <div>
          <label htmlFor="plan-trip-name" className="mb-1 block text-sm font-medium text-foreground">{t("nameLabel")} *</label>
          <input
            id="plan-trip-name"
            autoComplete="name"
            className={cn(inputCls, touched && !nameValid && "border-red-400")}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {touched && !nameValid && (
            <p className="text-xs text-red-500 mt-1">{t("required")}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="plan-trip-email" className="mb-1 block text-sm font-medium text-foreground">{t("emailLabel")} *</label>
          <input
            id="plan-trip-email"
            type="email"
            autoComplete="email"
            className={cn(inputCls, touched && !emailValid && "border-red-400")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {touched && !emailValid && (
            <p className="text-xs text-red-500 mt-1">{t("emailInvalid")}</p>
          )}
        </div>

        {/* Nationality */}
        <div>
        <label htmlFor="plan-trip-nationality" className="mb-1 block text-sm font-medium text-foreground">{t("nationalityLabel")}</label>
        <select
          id="plan-trip-nationality"
          className={inputCls}
          value={nationality}
          onChange={(e) => setNationality(e.target.value)}
        >
          <option value="">{t("selectNationality")}</option>
          {COUNTRIES.map((c) => (
            <option key={c.nationality} value={c.nationality}>
              {locale === "ar" ? c.nationalityAr : c.nationality}
            </option>
          ))}
        </select>
        </div>

        {/* Code + Mobile */}
        <div>
        <label htmlFor="plan-trip-mobile" className="mb-1 block text-sm font-medium text-foreground">{t("phoneLabel")}</label>
        <div className="flex gap-3">
          <select
            aria-label={t("code")}
            className={cn(inputCls, "w-32 shrink-0")}
            value={code}
            onChange={(e) => setCode(e.target.value)}
          >
            <option value="">{t("code")}</option>
            {COUNTRIES.filter((c) => c.dial !== "+").map((c) => (
              <option key={`${c.name}-${c.dial}`} value={c.dial}>
                {c.name} ({c.dial})
              </option>
            ))}
          </select>
          <input
            id="plan-trip-mobile"
            className={inputCls}
            dir="ltr"
            autoComplete="tel-national"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            inputMode="tel"
          />
        </div>
        </div>

        {/* Dates */}
        <div className="flex gap-3">
          <div className="flex-1">
            <label htmlFor="plan-trip-from" className="mb-1 block text-sm font-medium text-foreground">{t("from")} *</label>
            <DateField
              id="plan-trip-from"
              locale={locale}
              placeholder={t("pickDate")}
              invalid={touched && !fromValid}
              value={from}
              onChange={(v) => {
                setFrom(v)
                if (to && v > to) setTo("")
              }}
            />
          </div>
          <div className="flex-1">
            <label htmlFor="plan-trip-to" className="mb-1 block text-sm font-medium text-foreground">{t("to")}</label>
            <DateField
              id="plan-trip-to"
              locale={locale}
              placeholder={t("pickDate")}
              value={to}
              min={from || undefined}
              onChange={setTo}
            />
          </div>
        </div>

        {/* Travellers */}
        <div className="space-y-3 border-t border-border pt-3">
          <Counter label={t("adults")} sub={t("adultsAge")} value={adults} onChange={setAdults} min={1} />
          <Counter label={t("children")} sub={t("childrenAge")} value={children} onChange={setChildren} />
          <Counter label={t("infants")} sub={t("infantsAge")} value={infants} onChange={setInfants} />
        </div>

        {/* Requirements */}
        <div>
        <label htmlFor="plan-trip-notes" className="mb-1 block text-sm font-medium text-foreground">{t("requirementsLabel")}</label>
        <textarea
          id="plan-trip-notes"
          className={cn(inputCls, "resize-none min-h-[88px]")}
          placeholder={t("requirementsPlaceholder")}
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
        />
        </div>

        <div className="sr-only" aria-hidden="true">
          <label htmlFor="plan-trip-website">Website</label>
          <input
            id="plan-trip-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <RecaptchaCheckbox onChange={setCaptchaToken} resetSignal={captchaReset} />

        {/* Submit */}
        <button
          type="submit"
          disabled={loading || !captchaToken}
          className="w-full rounded-lg bg-brand-orange-solid text-white font-semibold py-3.5 text-base hover:bg-brand-orange-solid/90 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          {t("submit")}
        </button>
        <p className="text-xs text-muted-foreground text-center">{t("note")}</p>
      </div>
    </form>
  )
}
