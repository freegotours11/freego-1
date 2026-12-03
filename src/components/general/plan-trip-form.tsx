"use client"
import React, { useState } from "react"
import { useLocale, useTranslations } from "next-intl"
import { Minus, Plus, Check, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { COUNTRIES } from "@/data/countries"
import { toast } from "sonner"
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
          className="w-8 h-8 rounded-md bg-brand-orange text-white flex items-center justify-center disabled:opacity-40 hover:bg-brand-orange/90 transition-colors"
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className="w-6 text-center font-semibold tabular-nums">{value}</span>
        <button
          type="button"
          onClick={() => onChange(value + 1)}
          aria-label="increase"
          className="w-8 h-8 rounded-md bg-brand-orange text-white flex items-center justify-center hover:bg-brand-orange/90 transition-colors"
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
  const [touched, setTouched] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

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
    if (!isValid) return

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
        <div className="bg-brand-green text-white text-center py-4 px-5">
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
                        ? "bg-brand-orange text-white border-brand-orange"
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
              {c.nationality}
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
            <input
              id="plan-trip-from"
              lang={locale}
              type="date"
              className={cn(inputCls, touched && !fromValid && "border-red-400")}
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
          </div>
          <div className="flex-1">
            <label htmlFor="plan-trip-to" className="mb-1 block text-sm font-medium text-foreground">{t("to")}</label>
            <input
              id="plan-trip-to"
              lang={locale}
              type="date"
              className={inputCls}
              value={to}
              min={from || undefined}
              onChange={(e) => setTo(e.target.value)}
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

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-brand-orange text-white font-semibold py-3.5 text-base hover:bg-brand-orange/90 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          {t("submit")}
        </button>
        <p className="text-xs text-muted-foreground text-center">{t("note")}</p>
      </div>
    </form>
  )
}
