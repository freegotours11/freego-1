"use client"
import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useTranslations } from "next-intl"
import PlanTripForm, { type PlanTripDestinationOption } from "./plan-trip-form"
import {
  trackAnalyticsEvent,
  type AnalyticsEventParams,
} from "@/lib/analytics"

export default function BookingForm({
  trigger,
  destinations,
  preselectedSlug,
  defaultRequirements,
  analyticsContext,
}: {
  trigger?: React.ReactNode
  destinations?: PlanTripDestinationOption[]
  preselectedSlug?: string
  defaultRequirements?: string
  analyticsContext?: AnalyticsEventParams
}) {
  const tCommon = useTranslations("common")
  const [open, setOpen] = useState(false)
  const [instanceKey, setInstanceKey] = useState(0)

  function handleOpenChange(isOpen: boolean) {
    setOpen(isOpen)
    if (isOpen && !open && analyticsContext) {
      trackAnalyticsEvent("booking_form_open", analyticsContext)
    }
    if (!isOpen) setTimeout(() => setInstanceKey((k) => k + 1), 200)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="bg-brand-orange-solid text-white hover:bg-brand-orange-solid/90 px-6 py-3 rounded-md font-semibold text-base">
            {tCommon("planYourTrip")}
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="z-[9999] max-h-[90vh] overflow-y-auto p-0 rounded-xl gap-0 max-w-md">
        <DialogHeader className="sr-only">
          <DialogTitle>{tCommon("planYourTrip")}</DialogTitle>
          <DialogDescription>{tCommon("planYourTrip")}</DialogDescription>
        </DialogHeader>
        <PlanTripForm
          key={instanceKey}
          variant="dialog"
          destinations={destinations}
          preselectedSlug={preselectedSlug}
          defaultRequirements={defaultRequirements}
          analyticsContext={analyticsContext}
        />
      </DialogContent>
    </Dialog>
  )
}
