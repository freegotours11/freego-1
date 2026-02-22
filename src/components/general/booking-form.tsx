"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { cn } from "@/lib/utils"
import type { Package } from "@/lib/sanity/fetch"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"

const WHATSAPP_NUMBER = "201066109968"

const TRIP_TYPES = [
  { emoji: "🏛️", label: "Cultural" },
  { emoji: "🏖️", label: "Leisure" },
  { emoji: "🧗", label: "Adventure" },
  { emoji: "💑", label: "Honeymoon" },
  { emoji: "💼", label: "Corporate" },
  { emoji: "👥", label: "Group" },
]

const TRAVELER_OPTIONS = [
  { label: "Solo", sub: "Just me" },
  { label: "Couple", sub: "2 travelers" },
  { label: "Small Group", sub: "3–5 travelers" },
  { label: "Group", sub: "6–10 travelers" },
  { label: "Large Group", sub: "11+ travelers" },
]

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]

const ACCOMMODATION_OPTIONS = [
  { label: "Budget", description: "Comfortable & affordable", stars: 2 },
  { label: "Mid-range", description: "Great value & comfort", stars: 3 },
  { label: "Luxury", description: "Premium experience", stars: 5 },
]

const STEP_QUESTIONS = [
  "What type of trip are you looking for?",
  "How many travelers?",
  "When are you planning to travel?",
  "What accommodation level do you prefer?",
  "Your contact details",
  "Your booking summary",
]

interface BookingAnswers {
  tripType: string | null
  travelers: string | null
  month: string | null
  accommodation: string | null
  name: string
  phone: string
}

const variants = {
  enter: (dir: "forward" | "back") => ({
    x: dir === "forward" ? 40 : -40,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.22, ease: "easeOut" as const },
  },
  exit: (dir: "forward" | "back") => ({
    x: dir === "forward" ? -40 : 40,
    opacity: 0,
    transition: { duration: 0.18 },
  }),
}

function ProgressBar({ current, total }: { current: number; total: number }) {
  return (
    <div className="px-6 py-3">
      <div className="flex gap-1 mb-1.5">
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "h-1 flex-1 transition-colors duration-300",
              i < current ? "bg-brand-red" : "bg-border",
            )}
          />
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        Step {current} of {total}
      </p>
    </div>
  )
}

export default function BookingForm({ pkg }: { pkg: Package }) {
  const [open, setOpen] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [direction, setDirection] = useState<"forward" | "back">("forward")
  const [answers, setAnswers] = useState<BookingAnswers>({
    tripType: null,
    travelers: null,
    month: null,
    accommodation: null,
    name: "",
    phone: "",
  })
  const [contactError, setContactError] = useState("")

  function advance() {
    setDirection("forward")
    setCurrentStep((s) => s + 1)
  }

  function handleSelect(field: keyof BookingAnswers, value: string) {
    setAnswers((prev) => ({ ...prev, [field]: value }))
    setTimeout(() => advance(), 150)
  }

  function handleBack() {
    setDirection("back")
    setCurrentStep((s) => s - 1)
  }

  function handleContactSubmit() {
    if (!answers.name.trim() || !answers.phone.trim()) {
      setContactError("Please fill in both name and phone number.")
      return
    }
    setContactError("")
    advance()
  }

  function handleOpenChange(isOpen: boolean) {
    setOpen(isOpen)
    if (!isOpen) {
      setTimeout(() => {
        setCurrentStep(0)
        setDirection("forward")
        setAnswers({
          tripType: null,
          travelers: null,
          month: null,
          accommodation: null,
          name: "",
          phone: "",
        })
        setContactError("")
      }, 200)
    }
  }

  function buildWhatsAppUrl(): string {
    const message = [
      `Hi! I'm interested in: ${pkg.title}`,
      `Trip type: ${answers.tripType}`,
      `Travelers: ${answers.travelers}`,
      `Month: ${answers.month}`,
      `Accommodation: ${answers.accommodation}`,
      `Name: ${answers.name}`,
      `Phone: ${answers.phone}`,
    ].join("\n")
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className="bg-brand-orange text-white hover:bg-brand-orange/90 px-6 py-3 rounded-none font-semibold text-base">
          Book Now
        </Button>
      </DialogTrigger>

      <DialogContent className="z-[9999] max-h-[90vh] overflow-hidden flex flex-col p-0 rounded-none sm:rounded-none gap-0">
        <DialogHeader className="px-6 pt-6 pb-2 shrink-0">
          <DialogTitle className="text-base font-medium text-muted-foreground truncate">
            {pkg.title}
          </DialogTitle>
          <DialogDescription className="text-lg font-serif text-foreground mt-0.5">
            {STEP_QUESTIONS[currentStep]}
          </DialogDescription>
        </DialogHeader>

        <ProgressBar current={currentStep + 1} total={6} />

        <div className="flex-1 overflow-y-auto px-6 pb-4">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentStep}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              {/* Step 0 — Trip Type */}
              {currentStep === 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                  {TRIP_TYPES.map(({ emoji, label }) => (
                    <button
                      key={label}
                      onClick={() => handleSelect("tripType", label)}
                      className={cn(
                        "border-2 transition-all duration-150 p-4 flex flex-col items-center gap-2 rounded-none",
                        answers.tripType === label
                          ? "border-brand-red bg-accent/60"
                          : "border-border bg-card hover:border-brand-red hover:bg-accent/30",
                      )}
                    >
                      <span className="text-2xl">{emoji}</span>
                      <span className="text-sm font-medium">{label}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Step 1 — Travelers */}
              {currentStep === 1 && (
                <div className="flex flex-col gap-2 pt-2">
                  {TRAVELER_OPTIONS.map(({ label, sub }) => (
                    <button
                      key={label}
                      onClick={() => handleSelect("travelers", label)}
                      className={cn(
                        "border-2 transition-all duration-150 px-4 py-3 flex items-center justify-between rounded-none text-left",
                        answers.travelers === label
                          ? "border-brand-red bg-accent/60"
                          : "border-border bg-card hover:border-brand-red hover:bg-accent/30",
                      )}
                    >
                      <span className="font-medium">{label}</span>
                      <span className="text-sm text-muted-foreground">
                        {sub}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* Step 2 — Month */}
              {currentStep === 2 && (
                <div className="grid grid-cols-3 gap-2 pt-2">
                  {MONTHS.map((month) => (
                    <button
                      key={month}
                      onClick={() => handleSelect("month", month)}
                      className={cn(
                        "border-2 transition-all duration-150 py-2.5 text-sm font-medium rounded-none",
                        answers.month === month
                          ? "border-brand-red bg-accent/60"
                          : "border-border bg-card hover:border-brand-red hover:bg-accent/30",
                      )}
                    >
                      {month.slice(0, 3)}
                    </button>
                  ))}
                </div>
              )}

              {/* Step 3 — Accommodation */}
              {currentStep === 3 && (
                <div className="flex flex-col gap-3 pt-2">
                  {ACCOMMODATION_OPTIONS.map(
                    ({ label, description, stars }) => (
                      <button
                        key={label}
                        onClick={() => handleSelect("accommodation", label)}
                        className={cn(
                          "border-2 transition-all duration-150 px-4 py-4 flex items-center justify-between rounded-none text-left",
                          answers.accommodation === label
                            ? "border-brand-red bg-accent/60"
                            : "border-border bg-card hover:border-brand-red hover:bg-accent/30",
                        )}
                      >
                        <div>
                          <p className="font-medium">{label}</p>
                          <p className="text-sm text-muted-foreground">
                            {description}
                          </p>
                        </div>
                        <span className="text-yellow-400 text-sm">
                          {"★".repeat(stars)}
                        </span>
                      </button>
                    ),
                  )}
                </div>
              )}

              {/* Step 4 — Contact */}
              {currentStep === 4 && (
                <div className="flex flex-col gap-4 pt-2">
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">
                      Full Name
                    </label>
                    <Input
                      placeholder="Your name"
                      value={answers.name}
                      onChange={(e) =>
                        setAnswers((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      className="rounded-none"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">
                      Phone Number
                    </label>
                    <Input
                      placeholder="+20 100 000 0000"
                      value={answers.phone}
                      onChange={(e) =>
                        setAnswers((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }))
                      }
                      className="rounded-none"
                      type="tel"
                    />
                  </div>
                  {contactError && (
                    <p className="text-sm text-destructive">{contactError}</p>
                  )}
                  <Button
                    onClick={handleContactSubmit}
                    className="bg-brand-red text-white hover:bg-brand-red/90 rounded-none w-full"
                  >
                    Continue to Summary
                  </Button>
                </div>
              )}

              {/* Step 5 — Summary */}
              {currentStep === 5 && (
                <div className="flex flex-col gap-4 pt-2">
                  <div className="border border-border rounded-none">
                    <table className="w-full text-sm">
                      <tbody>
                        {[
                          ["Package", pkg.title],
                          ["Trip type", answers.tripType],
                          ["Travelers", answers.travelers],
                          ["Month", answers.month],
                          ["Accommodation", answers.accommodation],
                          ["Name", answers.name],
                          ["Phone", answers.phone],
                        ].map(([key, val]) => (
                          <tr
                            key={key}
                            className="border-b border-border last:border-0"
                          >
                            <td className="px-3 py-2 font-medium text-muted-foreground w-36">
                              {key}
                            </td>
                            <td className="px-3 py-2">{val}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 transition-colors w-full"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-5 h-5 shrink-0"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Book on WhatsApp
                  </a>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Back button footer */}
        {currentStep > 0 && currentStep < 5 && (
          <div className="shrink-0 border-t px-6 py-3">
            <button
              onClick={handleBack}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              ← Back
            </button>
          </div>
        )}
        {currentStep === 5 && (
          <div className="shrink-0 border-t px-6 py-3">
            <button
              onClick={handleBack}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              ← Edit details
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
