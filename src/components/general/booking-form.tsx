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

const WHATSAPP_NUMBER = "201066109968"

const DESTINATIONS = [
  {
    id: "cairo",
    label: "Cairo & Alexandria",
    icon: <GlobeIcon className="w-5 h-5" />,
  },
  {
    id: "luxor",
    label: "Luxor & Aswan",
    icon: <SunIcon className="w-5 h-5" />,
  },
  {
    id: "redsea",
    label: "Red Sea & Hurghada",
    icon: <OpacityIcon className="w-5 h-5" />,
  },
  {
    id: "marsa",
    label: "Marsa Alam",
    icon: <StarFilledIcon className="w-5 h-5" />,
  },
  {
    id: "nile",
    label: "Nile Journey",
    icon: <RocketIcon className="w-5 h-5" />,
  },
  {
    id: "desert",
    label: "White Desert",
    icon: <SewingPinFilledIcon className="w-5 h-5" />,
  },
]

const TRIP_TYPES = [
  { id: "solo", label: "Solo", icon: <PersonIcon className="w-5 h-5" /> },
  {
    id: "couple",
    label: "Couple",
    icon: <HeartFilledIcon className="w-5 h-5" />,
  },
  { id: "family", label: "Family", icon: <HomeIcon className="w-5 h-5" /> },
  { id: "group", label: "Group", icon: <BackpackIcon className="w-5 h-5" /> },
  {
    id: "corporate",
    label: "Corporate",
    icon: <CalendarIcon className="w-5 h-5" />,
  },
]

const BUDGETS = [
  { id: "budget", label: "Budget", sub: "< $500 / person" },
  { id: "mid", label: "Mid-range", sub: "$500 \u2013 $1,500 / person" },
  { id: "luxury", label: "Luxury", sub: "$1,500 \u2013 $3,000 / person" },
  { id: "ultra", label: "Ultra Luxury", sub: "$3,000+ / person" },
]

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

const SERVICES = [
  {
    id: "packages",
    label: "Multi-Day Tours",
    icon: <CalendarIcon className="w-5 h-5" />,
  },
  {
    id: "daytrips",
    label: "Day Tours",
    icon: <TimerIcon className="w-5 h-5" />,
  },
  {
    id: "nile_cruise",
    label: "Nile Cruise",
    icon: <RocketIcon className="w-5 h-5" />,
  },
  {
    id: "dahabiya",
    label: "Dahabiya Sailing",
    icon: <PaperPlaneIcon className="w-5 h-5" />,
  },
  {
    id: "felucca",
    label: "Felucca Ride",
    icon: <TransparencyGridIcon className="w-5 h-5" />,
  },
  {
    id: "balloon",
    label: "Hot Air Balloon",
    icon: <SunIcon className="w-5 h-5" />,
  },
  {
    id: "transfers",
    label: "Transfers",
    icon: <RocketIcon className="w-5 h-5" />,
  },
  { id: "hotels", label: "Hotels", icon: <HomeIcon className="w-5 h-5" /> },
  {
    id: "desert_safari",
    label: "Desert Safari",
    icon: <SunIcon className="w-5 h-5" />,
  },
  {
    id: "sound_light",
    label: "Sound & Light",
    icon: <StarFilledIcon className="w-5 h-5" />,
  },
  {
    id: "village",
    label: "Village Tours",
    icon: <HomeIcon className="w-5 h-5" />,
  },
  {
    id: "water",
    label: "Water Activities",
    icon: <OpacityIcon className="w-5 h-5" />,
  },
]

const STEPS = [
  { title: "Where in Egypt?", sub: "Choose one or more destinations" },
  { title: "Who\u2019s travelling?", sub: "Tell us about your group" },
  {
    title: "When are you planning?",
    sub: "Exact dates or general months",
    optional: true,
  },
  {
    title: "What\u2019s your budget?",
    sub: "Per person, excluding international flights",
  },
  {
    title: "What interests you?",
    sub: "Select services you\u2019d like help with",
    optional: true,
  },
]
const TOTAL_STEPS = STEPS.length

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

const variants = {
  enter: (dir: "forward" | "back") => ({
    x: dir === "forward" ? 30 : -30,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.2, ease: "easeOut" as const },
  },
  exit: (dir: "forward" | "back") => ({
    x: dir === "forward" ? -30 : 30,
    opacity: 0,
    transition: { duration: 0.15 },
  }),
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
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState<"forward" | "back">("forward")
  const [form, setForm] = useState<FunnelForm>(initialForm)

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

  function buildWhatsAppUrl(): string {
    const dest = form.destinations
      .map((d) => DESTINATIONS.find((x) => x.id === d)?.label)
      .join(", ")
    const type = TRIP_TYPES.find((x) => x.id === form.tripType)?.label || ""
    const budgetLabel = BUDGETS.find((x) => x.id === form.budget)?.sub || ""
    const svcs = form.services
      .map((s) => SERVICES.find((x) => x.id === s)?.label)
      .join(", ")
    let pax = `${form.adults} adult${form.adults !== 1 ? "s" : ""}`
    if (form.kids > 0)
      pax += `, ${form.kids} child${form.kids !== 1 ? "ren" : ""}`

    let dateStr = "Flexible / TBD"
    if (form.dateMode === "exact" && form.dateFrom) {
      dateStr = form.dateTo
        ? `${form.dateFrom} \u2192 ${form.dateTo}`
        : `From ${form.dateFrom}`
    } else if (form.months.length) {
      dateStr = form.months.map((m) => MONTHS[m]).join(", ")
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
  const sumDest = form.destinations.map(
    (d) => DESTINATIONS.find((x) => x.id === d)?.label,
  )
  const sumType = TRIP_TYPES.find((x) => x.id === form.tripType)
  const sumBudget = BUDGETS.find((x) => x.id === form.budget)
  const sumSvcs = form.services
    .map((s) => SERVICES.find((x) => x.id === s))
    .filter(Boolean)
  let sumDate = "Flexible"
  if (form.dateMode === "exact" && form.dateFrom) {
    sumDate = form.dateTo
      ? `${form.dateFrom} \u2192 ${form.dateTo}`
      : `From ${form.dateFrom}`
  } else if (form.months.length) {
    sumDate = form.months.map((m) => MONTHS[m]).join(", ")
  }
  if (form.duration) sumDate += ` \u00B7 ${form.duration}`

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="bg-brand-orange text-white hover:bg-brand-orange/90 px-6 py-3 rounded-none font-semibold text-base">
            Plan Your Trip
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="z-[9999] max-h-[90vh] overflow-hidden flex flex-col p-0 rounded-none sm:rounded-none gap-0 max-w-lg">
        <DialogHeader className="px-6 pt-6 pb-2 shrink-0">
          <DialogTitle className="text-sm font-medium text-muted-foreground">
            {step < TOTAL_STEPS
              ? `Step ${step + 1} of ${TOTAL_STEPS}`
              : "Almost there"}
          </DialogTitle>
          <DialogDescription className="text-lg font-serif text-foreground mt-0.5">
            {step < TOTAL_STEPS ? STEPS[step].title : "Your trip summary"}
          </DialogDescription>
          {step < TOTAL_STEPS && (
            <p className="text-xs text-muted-foreground mt-1">
              {STEPS[step].sub}
              {STEPS[step].optional && (
                <span className="ml-2 text-xs text-muted-foreground/60 uppercase tracking-wide">
                  Optional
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
                  {DESTINATIONS.map((d) => {
                    const selected = form.destinations.includes(d.id)
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() =>
                          setForm((f) => ({
                            ...f,
                            destinations: toggle(f.destinations, d.id),
                          }))
                        }
                        className={cn(
                          "flex items-center gap-2.5 px-3 py-3 text-left transition-all text-sm rounded-md",
                          selected
                            ? "bg-accent ring-1 ring-brand-red/40"
                            : "hover:bg-accent/50",
                        )}
                      >
                        <span className="text-base">{d.icon}</span>
                        <span className="font-medium">{d.label}</span>
                        {selected && (
                          <Check className="w-3.5 h-3.5 ml-auto text-brand-red" />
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
                    {TRIP_TYPES.map((t) => {
                      const selected = form.tripType === t.id
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() =>
                            setForm((f) => ({ ...f, tripType: t.id }))
                          }
                          className={cn(
                            "flex items-center gap-1.5 px-3 py-2 text-sm transition-all rounded-md",
                            selected
                              ? "bg-accent ring-1 ring-brand-red/40"
                              : "hover:bg-accent/50",
                          )}
                        >
                          <span>{t.icon}</span>
                          <span className="font-medium">{t.label}</span>
                        </button>
                      )
                    })}
                  </div>
                  <div className="border-t pt-3 space-y-1">
                    <Counter
                      label="Adults"
                      value={form.adults}
                      onChange={(v) => setForm((f) => ({ ...f, adults: v }))}
                      min={1}
                    />
                    <Counter
                      label="Children"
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
                      General months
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
                      Exact dates
                    </button>
                  </div>

                  {form.dateMode === "months" && (
                    <div className="grid grid-cols-4 gap-1.5">
                      {MONTHS.map((m, i) => {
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
                            {m}
                          </button>
                        )
                      })}
                    </div>
                  )}

                  {form.dateMode === "exact" && (
                    <div className="flex gap-3">
                      <div className="flex-1">
                        <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1 block">
                          Arrival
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
                          Departure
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
                      Duration (optional)
                    </label>
                    <input
                      className="w-full px-3 py-2 border border-border rounded-md text-sm bg-background"
                      placeholder="e.g. 7 nights, 10 days..."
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
                  {BUDGETS.map((b) => {
                    const selected = form.budget === b.id
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, budget: b.id }))}
                        className={cn(
                          "flex items-center justify-between w-full px-4 py-3 text-left transition-all rounded-md",
                          selected
                            ? "bg-accent ring-1 ring-brand-red/40"
                            : "hover:bg-accent/50",
                        )}
                      >
                        <span className="font-medium text-sm">{b.label}</span>
                        <span className="text-xs text-muted-foreground">
                          {b.sub}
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
                    {SERVICES.map((s) => {
                      const selected = form.services.includes(s.id)
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() =>
                            setForm((f) => ({
                              ...f,
                              services: toggle(f.services, s.id),
                            }))
                          }
                          className={cn(
                            "flex items-center gap-2 px-3 py-2.5 text-left transition-all text-sm rounded-md",
                            selected
                              ? "bg-accent ring-1 ring-brand-red/40"
                              : "hover:bg-accent/50",
                          )}
                        >
                          <span className="text-base shrink-0">{s.icon}</span>
                          <span className="font-medium text-xs">{s.label}</span>
                          {selected && (
                            <Check className="w-3 h-3 ml-auto text-brand-red shrink-0" />
                          )}
                        </button>
                      )
                    })}
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1 block">
                      Anything else? (optional)
                    </label>
                    <textarea
                      className="w-full px-3 py-2 border border-border rounded-md text-sm bg-background resize-none min-h-[60px]"
                      placeholder="Special requests, accessibility needs..."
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
                          Destinations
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
                          Travellers
                        </p>
                        <p className="font-medium">
                          {sumType?.label} &middot; {form.adults} adult
                          {form.adults !== 1 ? "s" : ""}
                          {form.kids > 0 &&
                            `, ${form.kids} child${form.kids !== 1 ? "ren" : ""}`}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-base shrink-0">
                        <CalendarIcon className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">
                          Dates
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
                          Budget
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
                            Services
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
                            Notes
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
                    Send to FreeGo on WhatsApp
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
              {step === 5 ? "\u2190 Edit details" : "\u2190 Back"}
            </button>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-3">
            {step < TOTAL_STEPS && STEPS[step]?.optional && (
              <button
                onClick={advance}
                className="text-xs text-muted-foreground hover:text-foreground underline transition-colors"
              >
                Skip
              </button>
            )}
            {step < TOTAL_STEPS && (
              <Button
                onClick={advance}
                disabled={!canNext()}
                className="bg-brand-red text-white hover:bg-brand-red/90 rounded-none text-sm px-5 py-2 disabled:opacity-30"
              >
                {step === TOTAL_STEPS - 1 ? "Review \u2192" : "Continue \u2192"}
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
