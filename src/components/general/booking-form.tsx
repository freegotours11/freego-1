"use client"
import React, { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Check, Minus, Plus } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  SewingPinFilledIcon,
  SunIcon,
  GlobeIcon,
  PersonIcon,
  HeartFilledIcon,
  BackpackIcon,
  CalendarIcon,
  RocketIcon,
  HomeIcon,
  StarFilledIcon,
  TimerIcon,
  TransparencyGridIcon,
  PaperPlaneIcon,
  CookieIcon,
  OpacityIcon,
} from "@radix-ui/react-icons"
import { useTranslations, useLocale } from "next-intl"

const WHATSAPP_NUMBER = "201066109968"

const DESTINATION_IDS = ["cairo", "luxor", "redsea", "marsa", "nile", "desert"] as const
const DESTINATION_ICONS = [
  <GlobeIcon key="cairo" className="w-5 h-5" />,
  <SunIcon key="luxor" className="w-5 h-5" />,
  <OpacityIcon key="redsea" className="w-5 h-5" />,
  <StarFilledIcon key="marsa" className="w-5 h-5" />,
  <RocketIcon key="nile" className="w-5 h-5" />,
  <SewingPinFilledIcon key="desert" className="w-5 h-5" />,
]
const DESTINATION_KEYS = [
  "destCairoAlex",
  "destLuxorAswan",
  "destRedSea",
  "destMarsaAlam",
  "destNile",
  "destDesert",
] as const

const TRIP_TYPE_IDS = ["solo", "couple", "family", "group", "corporate"] as const
const TRIP_TYPE_ICONS = [
  <PersonIcon key="solo" className="w-5 h-5" />,
  <HeartFilledIcon key="couple" className="w-5 h-5" />,
  <HomeIcon key="family" className="w-5 h-5" />,
  <BackpackIcon key="group" className="w-5 h-5" />,
  <CalendarIcon key="corporate" className="w-5 h-5" />,
]
const TRIP_TYPE_KEYS = [
  "typeSolo",
  "typeCouple",
  "typeFamily",
  "typeGroup",
  "typeCorporate",
] as const

const BUDGET_IDS = ["budget", "mid", "luxury", "ultra"] as const
const BUDGET_LABEL_KEYS = [
  "budgetBudget",
  "budgetMid",
  "budgetLuxury",
  "budgetUltra",
] as const
const BUDGET_SUB_KEYS = [
  "budgetBudgetSub",
  "budgetMidSub",
  "budgetLuxurySub",
  "budgetUltraSub",
] as const

const MONTH_KEYS = [
  "monthJan", "monthFeb", "monthMar", "monthApr",
  "monthMay", "monthJun", "monthJul", "monthAug",
  "monthSep", "monthOct", "monthNov", "monthDec",
] as const

const SERVICE_IDS = [
  "packages", "daytrips", "nile_cruise", "dahabiya",
  "felucca", "balloon", "transfers", "hotels",
  "desert_safari", "sound_light", "village", "water",
] as const
const SERVICE_ICONS = [
  <CalendarIcon key="packages" className="w-5 h-5" />,
  <TimerIcon key="daytrips" className="w-5 h-5" />,
  <RocketIcon key="nile_cruise" className="w-5 h-5" />,
  <PaperPlaneIcon key="dahabiya" className="w-5 h-5" />,
  <TransparencyGridIcon key="felucca" className="w-5 h-5" />,
  <SunIcon key="balloon" className="w-5 h-5" />,
  <RocketIcon key="transfers" className="w-5 h-5" />,
  <HomeIcon key="hotels" className="w-5 h-5" />,
  <SunIcon key="desert_safari" className="w-5 h-5" />,
  <StarFilledIcon key="sound_light" className="w-5 h-5" />,
  <HomeIcon key="village" className="w-5 h-5" />,
  <OpacityIcon key="water" className="w-5 h-5" />,
]
const SERVICE_KEYS = [
  "svcMultiDay", "svcDayTours", "svcNileCruise", "svcDahabiya",
  "svcFelucca", "svcBalloon", "svcTransfers", "svcHotels",
  "svcDesertSafari", "svcSoundLight", "svcVillage", "svcWater",
] as const

const STEP_TITLE_KEYS = [
  "step0Title", "step1Title", "step2Title", "step3Title", "step4Title",
] as const
const STEP_SUB_KEYS = [
  "step0Sub", "step1Sub", "step2Sub", "step3Sub", "step4Sub",
] as const
const STEP_OPTIONAL = [false, false, true, false, true]
const TOTAL_STEPS = 5

interface FunnelForm {
  destinations: string[]
  tripType: string
  adults: number
  kids: number
  dateMode: "months" | "exact"
  dateFrom: string
  dateTo: string
  months: number[]
  duration: string
  budget: string
  services: string[]
  notes: string
}

const initialForm: FunnelForm = {
  destinations: [],
  tripType: "",
  adults: 2,
  kids: 0,
  dateMode: "months",
  dateFrom: "",
  dateTo: "",
  months: [],
  duration: "",
  budget: "",
  services: [],
  notes: "",
}

function toggle<T>(arr: T[], val: T): T[] {
  return arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]
}

function ProgressBar({ current, total }: { current: number; total: number }) {
  return (
    <div className="px-6 py-3">
      <div className="flex gap-1 mb-1.5">
        {Array.from({ length: total + 1 }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "h-1 flex-1 rounded-full transition-colors duration-300",
              i <= current ? "bg-brand-red" : "bg-border",
            )}
          />
        ))}
      </div>
    </div>
  )
}

function Counter({
  label,
  value,
  onChange,
  min = 0,
  max = 50,
}: {
  label: string
  value: number
  onChange: (v: number) => void
  min?: number
  max?: number
}) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm font-medium">{label}</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-accent transition-colors disabled:opacity-30"
          disabled={value <= min}
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
        <span className="text-lg font-semibold w-6 text-center tabular-nums">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-accent transition-colors disabled:opacity-30"
          disabled={value >= max}
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}

export default function BookingForm({
  trigger,
}: {
  trigger?: React.ReactNode
}) {
  const t = useTranslations("booking")
  const tCommon = useTranslations("common")
  const locale = useLocale()
  const isRtl = locale === "ar"

  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState<"forward" | "back">("forward")
  const [form, setForm] = useState<FunnelForm>(initialForm)

  const variants = {
    enter: (dir: "forward" | "back") => ({
      x: dir === "forward" ? (isRtl ? -30 : 30) : (isRtl ? 30 : -30),
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.2, ease: "easeOut" as const },
    },
    exit: (dir: "forward" | "back") => ({
      x: dir === "forward" ? (isRtl ? 30 : -30) : (isRtl ? -30 : 30),
      opacity: 0,
      transition: { duration: 0.15 },
    }),
  }

  function advance() {
    setDirection("forward")
    setStep((s) => s + 1)
  }

  function goBack() {
    setDirection("back")
    setStep((s) => s - 1)
  }

  function handleOpenChange(isOpen: boolean) {
    setOpen(isOpen)
    if (!isOpen) {
      setTimeout(() => {
        setStep(0)
        setDirection("forward")
        setForm(initialForm)
      }, 200)
    }
  }

  function canNext(): boolean {
    if (step === 0) return form.destinations.length > 0
    if (step === 1) return form.tripType !== "" && form.adults >= 1
    if (step === 2) return true
    if (step === 3) return form.budget !== ""
    if (step === 4) return true
    return true
  }

  // WhatsApp message is kept in English for business processing
  function buildWhatsAppUrl(): string {
    const dest = form.destinations
      .map((d) => {
        const idx = DESTINATION_IDS.indexOf(d as typeof DESTINATION_IDS[number])
        return idx >= 0 ? t(DESTINATION_KEYS[idx]) : d
      })
      .join(", ")
    const typeIdx = TRIP_TYPE_IDS.indexOf(form.tripType as typeof TRIP_TYPE_IDS[number])
    const type = typeIdx >= 0 ? t(TRIP_TYPE_KEYS[typeIdx]) : ""
    const budgetIdx = BUDGET_IDS.indexOf(form.budget as typeof BUDGET_IDS[number])
    const budgetLabel = budgetIdx >= 0 ? t(BUDGET_SUB_KEYS[budgetIdx]) : ""
    const svcs = form.services
      .map((s) => {
        const idx = SERVICE_IDS.indexOf(s as typeof SERVICE_IDS[number])
        return idx >= 0 ? t(SERVICE_KEYS[idx]) : s
      })
      .join(", ")
    let pax = `${form.adults} ${form.adults !== 1 ? t("adultPlural") : t("adultSingular")}`
    if (form.kids > 0)
      pax += `, ${form.kids} ${form.kids !== 1 ? t("childPlural") : t("childSingular")}`

    let dateStr = t("flexible")
    if (form.dateMode === "exact" && form.dateFrom) {
      dateStr = form.dateTo
        ? `${form.dateFrom} \u2192 ${form.dateTo}`
        : `From ${form.dateFrom}`
    } else if (form.months.length) {
      dateStr = form.months.map((m) => t(MONTH_KEYS[m])).join(", ")
    }
    if (form.duration) dateStr += ` \u00B7 ${form.duration}`

    const lines = [
      `Hello FreeGo Tours!`,
      `I'd like to plan a trip to Egypt:`,
      `Destinations: ${dest}`,
      `${type} \u00B7 ${pax}`,
      `Travel dates: ${dateStr}`,
      `Budget: ${budgetLabel} per person`,
      svcs ? `Interested in: ${svcs}` : null,
      form.notes ? `Notes: ${form.notes}` : null,
      `\nPlease help me plan my itinerary!`,
    ]
      .filter(Boolean)
      .join("\n")
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`
  }

  // Summary data
  const sumDest = form.destinations.map((d) => {
    const idx = DESTINATION_IDS.indexOf(d as typeof DESTINATION_IDS[number])
    return idx >= 0 ? t(DESTINATION_KEYS[idx]) : d
  })
  const sumTypeIdx = TRIP_TYPE_IDS.indexOf(form.tripType as typeof TRIP_TYPE_IDS[number])
  const sumType = sumTypeIdx >= 0 ? { label: t(TRIP_TYPE_KEYS[sumTypeIdx]), icon: TRIP_TYPE_ICONS[sumTypeIdx] } : null
  const sumBudgetIdx = BUDGET_IDS.indexOf(form.budget as typeof BUDGET_IDS[number])
  const sumBudget = sumBudgetIdx >= 0 ? { label: t(BUDGET_LABEL_KEYS[sumBudgetIdx]), sub: t(BUDGET_SUB_KEYS[sumBudgetIdx]) } : null
  const sumSvcs = form.services
    .map((s) => {
      const idx = SERVICE_IDS.indexOf(s as typeof SERVICE_IDS[number])
      return idx >= 0 ? { label: t(SERVICE_KEYS[idx]) } : null
    })
    .filter(Boolean)
  let sumDate = t("flexible")
  if (form.dateMode === "exact" && form.dateFrom) {
    sumDate = form.dateTo
      ? `${form.dateFrom} \u2192 ${form.dateTo}`
      : `From ${form.dateFrom}`
  } else if (form.months.length) {
    sumDate = form.months.map((m) => t(MONTH_KEYS[m])).join(", ")
  }
  if (form.duration) sumDate += ` \u00B7 ${form.duration}`

  const arrowForward = isRtl ? "\u2190" : "\u2192"
  const arrowBack = isRtl ? "\u2192" : "\u2190"

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="bg-brand-orange text-white hover:bg-brand-orange/90 px-6 py-3 rounded-none font-semibold text-base">
            {tCommon("planYourTrip")}
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="z-[9999] max-h-[90vh] overflow-hidden flex flex-col p-0 rounded-none sm:rounded-none gap-0 max-w-lg">
        <DialogHeader className="px-6 pt-6 pb-2 shrink-0">
          <DialogTitle className="text-sm font-medium text-muted-foreground">
            {step < TOTAL_STEPS
              ? t("stepOf", { current: step + 1, total: TOTAL_STEPS })
              : t("almostThere")}
          </DialogTitle>
          <DialogDescription className="text-lg font-serif text-foreground mt-0.5">
            {step < TOTAL_STEPS ? t(STEP_TITLE_KEYS[step]) : t("yourTripSummary")}
          </DialogDescription>
          {step < TOTAL_STEPS && (
            <p className="text-xs text-muted-foreground mt-1">
              {t(STEP_SUB_KEYS[step])}
              {STEP_OPTIONAL[step] && (
                <span className="ms-2 text-xs text-muted-foreground/60 uppercase tracking-wide">
                  {t("optional")}
                </span>
              )}
            </p>
          )}
        </DialogHeader>

        <ProgressBar current={step} total={TOTAL_STEPS} />

        <div className="flex-1 overflow-y-auto px-6 pb-4">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              {/* Step 0 — Destinations */}
              {step === 0 && (
                <div className="grid grid-cols-2 gap-2 pt-1">
                  {DESTINATION_IDS.map((id, i) => {
                    const selected = form.destinations.includes(id)
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() =>
                          setForm((f) => ({
                            ...f,
                            destinations: toggle(f.destinations, id),
                          }))
                        }
                        className={cn(
                          "flex items-center gap-2.5 px-3 py-3 text-start transition-all text-sm rounded-md",
                          selected
                            ? "bg-accent ring-1 ring-brand-red/40"
                            : "hover:bg-accent/50",
                        )}
                      >
                        <span className="text-base">{DESTINATION_ICONS[i]}</span>
                        <span className="font-medium">{t(DESTINATION_KEYS[i])}</span>
                        {selected && (
                          <Check className="w-3.5 h-3.5 ms-auto text-brand-red" />
                        )}
                      </button>
                    )
                  })}
                </div>
              )}

              {/* Step 1 — Who's travelling */}
              {step === 1 && (
                <div className="space-y-4 pt-1">
                  <div className="flex flex-wrap gap-2">
                    {TRIP_TYPE_IDS.map((id, i) => {
                      const selected = form.tripType === id
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() =>
                            setForm((f) => ({ ...f, tripType: id }))
                          }
                          className={cn(
                            "flex items-center gap-1.5 px-3 py-2 text-sm transition-all rounded-md",
                            selected
                              ? "bg-accent ring-1 ring-brand-red/40"
                              : "hover:bg-accent/50",
                          )}
                        >
                          <span>{TRIP_TYPE_ICONS[i]}</span>
                          <span className="font-medium">{t(TRIP_TYPE_KEYS[i])}</span>
                        </button>
                      )
                    })}
                  </div>
                  <div className="border-t pt-3 space-y-1">
                    <Counter
                      label={t("adults")}
                      value={form.adults}
                      onChange={(v) => setForm((f) => ({ ...f, adults: v }))}
                      min={1}
                    />
                    <Counter
                      label={t("children")}
                      value={form.kids}
                      onChange={(v) => setForm((f) => ({ ...f, kids: v }))}
                    />
                  </div>
                </div>
              )}

              {/* Step 2 — When */}
              {step === 2 && (
                <div className="space-y-4 pt-1">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className={cn(
                        "flex-1 py-2 text-xs uppercase tracking-wider font-medium transition-all rounded-md",
                        form.dateMode === "months"
                          ? "bg-accent ring-1 ring-brand-red/40"
                          : "hover:bg-accent/50",
                      )}
                      onClick={() =>
                        setForm((f) => ({ ...f, dateMode: "months" }))
                      }
                    >
                      {t("generalMonths")}
                    </button>
                    <button
                      type="button"
                      className={cn(
                        "flex-1 py-2 text-xs uppercase tracking-wider font-medium transition-all rounded-md",
                        form.dateMode === "exact"
                          ? "bg-accent ring-1 ring-brand-red/40"
                          : "hover:bg-accent/50",
                      )}
                      onClick={() =>
                        setForm((f) => ({ ...f, dateMode: "exact" }))
                      }
                    >
                      {t("exactDates")}
                    </button>
                  </div>

                  {form.dateMode === "months" && (
                    <div className="grid grid-cols-4 gap-1.5">
                      {MONTH_KEYS.map((key, i) => {
                        const selected = form.months.includes(i)
                        return (
                          <button
                            key={i}
                            type="button"
                            onClick={() =>
                              setForm((f) => ({
                                ...f,
                                months: toggle(f.months, i),
                              }))
                            }
                            className={cn(
                              "py-2 text-sm font-medium transition-all rounded-md",
                              selected
                                ? "bg-accent ring-1 ring-brand-red/40"
                                : "hover:bg-accent/50",
                            )}
                          >
                            {t(key)}
                          </button>
                        )
                      })}
                    </div>
                  )}

                  {form.dateMode === "exact" && (
                    <div className="flex gap-3">
                      <div className="flex-1">
                        <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1 block">
                          {t("arrival")}
                        </label>
                        <input
                          type="date"
                          className="w-full px-3 py-2 border border-border rounded-md text-sm bg-background"
                          value={form.dateFrom}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, dateFrom: e.target.value }))
                          }
                        />
                      </div>
                      <div className="flex-1">
                        <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1 block">
                          {t("departure")}
                        </label>
                        <input
                          type="date"
                          className="w-full px-3 py-2 border border-border rounded-md text-sm bg-background"
                          value={form.dateTo}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, dateTo: e.target.value }))
                          }
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1 block">
                      {t("durationLabel")}
                    </label>
                    <input
                      className="w-full px-3 py-2 border border-border rounded-md text-sm bg-background"
                      placeholder={t("durationPlaceholder")}
                      value={form.duration}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, duration: e.target.value }))
                      }
                    />
                  </div>
                </div>
              )}

              {/* Step 3 — Budget */}
              {step === 3 && (
                <div className="space-y-2 pt-1">
                  {BUDGET_IDS.map((id, i) => {
                    const selected = form.budget === id
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, budget: id }))}
                        className={cn(
                          "flex items-center justify-between w-full px-4 py-3 text-start transition-all rounded-md",
                          selected
                            ? "bg-accent ring-1 ring-brand-red/40"
                            : "hover:bg-accent/50",
                        )}
                      >
                        <span className="font-medium text-sm">{t(BUDGET_LABEL_KEYS[i])}</span>
                        <span className="text-xs text-muted-foreground">
                          {t(BUDGET_SUB_KEYS[i])}
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}

              {/* Step 4 — Services */}
              {step === 4 && (
                <div className="space-y-4 pt-1">
                  <div className="grid grid-cols-2 gap-1.5">
                    {SERVICE_IDS.map((id, i) => {
                      const selected = form.services.includes(id)
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() =>
                            setForm((f) => ({
                              ...f,
                              services: toggle(f.services, id),
                            }))
                          }
                          className={cn(
                            "flex items-center gap-2 px-3 py-2.5 text-start transition-all text-sm rounded-md",
                            selected
                              ? "bg-accent ring-1 ring-brand-red/40"
                              : "hover:bg-accent/50",
                          )}
                        >
                          <span className="text-base shrink-0">{SERVICE_ICONS[i]}</span>
                          <span className="font-medium text-xs">{t(SERVICE_KEYS[i])}</span>
                          {selected && (
                            <Check className="w-3 h-3 ms-auto text-brand-red shrink-0" />
                          )}
                        </button>
                      )
                    })}
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1 block">
                      {t("anythingElse")}
                    </label>
                    <textarea
                      className="w-full px-3 py-2 border border-border rounded-md text-sm bg-background resize-none min-h-[60px]"
                      placeholder={t("notesPlaceholder")}
                      value={form.notes}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, notes: e.target.value }))
                      }
                    />
                  </div>
                </div>
              )}

              {/* Step 5 — Summary */}
              {step === 5 && (
                <div className="space-y-4 pt-1">
                  <div className="space-y-3 text-sm">
                    <div className="flex gap-3">
                      <span className="text-base shrink-0">
                        <SewingPinFilledIcon className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">
                          {t("summaryDestinations")}
                        </p>
                        <p className="font-medium">{sumDest.join(", ")}</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-base shrink-0">
                        {sumType?.icon || <PersonIcon className="w-5 h-5" />}
                      </span>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">
                          {t("summaryTravellers")}
                        </p>
                        <p className="font-medium">
                          {sumType?.label} &middot; {form.adults} {form.adults !== 1 ? t("adultPlural") : t("adultSingular")}
                          {form.kids > 0 &&
                            `, ${form.kids} ${form.kids !== 1 ? t("childPlural") : t("childSingular")}`}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-base shrink-0">
                        <CalendarIcon className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">
                          {t("summaryDates")}
                        </p>
                        <p className="font-medium">{sumDate}</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-base shrink-0">
                        <CookieIcon className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">
                          {t("summaryBudget")}
                        </p>
                        <p className="font-medium">
                          {sumBudget?.label}{" "}
                          <span className="text-muted-foreground font-normal">
                            ({sumBudget?.sub})
                          </span>
                        </p>
                      </div>
                    </div>
                    {sumSvcs.length > 0 && (
                      <div className="flex gap-3">
                        <span className="text-base shrink-0">
                          <BackpackIcon className="w-5 h-5" />
                        </span>
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-wider">
                            {t("summaryServices")}
                          </p>
                          <p className="font-medium">
                            {sumSvcs.map((s) => s!.label).join(", ")}
                          </p>
                        </div>
                      </div>
                    )}
                    {form.notes && (
                      <div className="flex gap-3">
                        <span className="text-base shrink-0">
                          <PaperPlaneIcon className="w-5 h-5" />
                        </span>
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-wider">
                            {t("summaryNotes")}
                          </p>
                          <p className="font-medium">{form.notes}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 transition-colors text-sm"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-5 h-5 shrink-0"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    {t("sendWhatsApp")}
                  </a>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer navigation */}
        <div className="shrink-0 border-t px-6 py-3 flex items-center justify-between">
          {step > 0 ? (
            <button
              onClick={goBack}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {step === 5 ? `${arrowBack} ${t("editDetails")}` : `${arrowBack} ${tCommon("back")}`}
            </button>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-3">
            {step < TOTAL_STEPS && STEP_OPTIONAL[step] && (
              <button
                onClick={advance}
                className="text-xs text-muted-foreground hover:text-foreground underline transition-colors"
              >
                {tCommon("skip")}
              </button>
            )}
            {step < TOTAL_STEPS && (
              <Button
                onClick={advance}
                disabled={!canNext()}
                className="bg-brand-red text-white hover:bg-brand-red/90 rounded-none text-sm px-5 py-2 disabled:opacity-30"
              >
                {step === TOTAL_STEPS - 1 ? `${t("review")} ${arrowForward}` : `${tCommon("continue")} ${arrowForward}`}
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
