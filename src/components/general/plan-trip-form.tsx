"use client"
import React, { useState } from "react"
import { useTranslations } from "next-intl"
import { Minus, Plus, Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { COUNTRIES } from "@/data/countries"

export const DEFAULT_WHATSAPP_NUMBER = "201066109968"

export interface PlanTripDestinationOption {
  slug: string
  label: string
}

interface PlanTripFormProps {
  variant?: "page" | "dialog" | "compact"
  destinations?: PlanTripDestinationOption[]
  preselectedSlug?: string
  defaultRequirements?: string
  whatsappNumber?: string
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
        <p className="font-semibold text-[#16294e]">{label}</p>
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
  whatsappNumber = DEFAULT_WHATSAPP_NUMBER,
  hideHeader = false,
}: PlanTripFormProps) {
  const t = useTranslations("planTrip")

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

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const nameValid = name.trim().length > 0
  const fromValid = from.trim().length > 0
  const isValid = nameValid && emailValid && fromValid

  function toggleDest(slug: string) {
    setSelected((s) => (s.includes(slug) ? s.filter((x) => x !== slug) : [...s, slug]))
  }

  function buildWhatsAppUrl(): string {
    const destLabels = selected
      .map((slug) => destinations.find((d) => d.slug === slug)?.label || slug)
      .join(", ")
    const pax = [
      `${adults} ${adults === 1 ? "adult" : "adults"}`,
      children > 0 ? `${children} ${children === 1 ? "child" : "children"}` : null,
      infants > 0 ? `${infants} ${infants === 1 ? "infant" : "infants"}` : null,
    ]
      .filter(Boolean)
      .join(", ")

    const lines = [
      `Hello FreeGo Tours! I'd like to plan a trip.`,
      `Name: ${name}`,
      `Email: ${email}`,
      nationality ? `Nationality: ${nationality}` : null,
      mobile ? `Mobile: ${code} ${mobile}`.trim() : null,
      destLabels ? `Destinations: ${destLabels}` : null,
      `Dates: ${from}${to ? ` → ${to}` : ""}`,
      `Travellers: ${pax}`,
      requirements ? `Requirements: ${requirements}` : null,
    ]
      .filter(Boolean)
      .join("\n")
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines)}`
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setTouched(true)
    if (!isValid) return
    window.open(buildWhatsAppUrl(), "_blank", "noopener,noreferrer")
  }

  const inputCls =
    "w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-orange/40"

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "flex flex-col overflow-hidden rounded-xl border border-border bg-card",
        variant === "dialog" && "border-0 rounded-none",
      )}
    >
      {!hideHeader && (
        <div className="bg-[#16294e] text-white text-center py-4 px-5">
          <h3 className="font-display text-xl md:text-2xl">{t("headerTitle")}</h3>
        </div>
      )}

      <div className="flex flex-col gap-3.5 p-5">
        {/* Dynamic destinations */}
        {destinations.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-[#16294e] mb-2">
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
          <input
            className={cn(inputCls, touched && !nameValid && "border-red-400")}
            placeholder={t("namePlaceholder")}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {touched && !nameValid && (
            <p className="text-xs text-red-500 mt-1">{t("required")}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <input
            type="email"
            className={cn(inputCls, touched && !emailValid && "border-red-400")}
            placeholder={t("emailPlaceholder")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {touched && !emailValid && (
            <p className="text-xs text-red-500 mt-1">{t("emailInvalid")}</p>
          )}
        </div>

        {/* Nationality */}
        <select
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

        {/* Code + Mobile */}
        <div className="flex gap-3">
          <select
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
            className={inputCls}
            placeholder={t("mobile")}
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            inputMode="tel"
          />
        </div>

        {/* Dates */}
        <div className="flex gap-3">
          <div className="flex-1">
            <label className="block text-xs text-muted-foreground mb-1">{t("from")} *</label>
            <input
              type="date"
              className={cn(inputCls, touched && !fromValid && "border-red-400")}
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
          </div>
          <div className="flex-1">
            <label className="block text-xs text-muted-foreground mb-1">{t("to")}</label>
            <input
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
        <textarea
          className={cn(inputCls, "resize-none min-h-[88px]")}
          placeholder={t("requirementsPlaceholder")}
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
        />

        {/* Submit */}
        <button
          type="submit"
          className="w-full rounded-lg bg-brand-orange text-white font-semibold py-3.5 text-base hover:bg-brand-orange/90 transition-colors"
        >
          {t("submit")}
        </button>
        <p className="text-xs text-muted-foreground text-center">{t("note")}</p>
      </div>
    </form>
  )
}
