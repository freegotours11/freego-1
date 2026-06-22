"use client"
import { useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import BookingForm from "@/components/general/booking-form"
import { type PlanTripDestinationOption } from "@/components/general/plan-trip-form"

export default function EnquiryWidget({
  price,
  packageTitle,
  destinations,
  preselectedSlug,
}: {
  price?: string
  packageTitle: string
  destinations?: PlanTripDestinationOption[]
  preselectedSlug?: string
}) {
  const t = useTranslations("packageDetail")

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
      {price && (
        <div className="mb-4">
          <span className="block text-xs text-muted-foreground uppercase tracking-wider">
            {t("from")}
          </span>
          <span className="text-2xl font-display text-brand-red">{price}</span>
          <span className="text-sm text-muted-foreground ms-1">{t("perPerson")}</span>
        </div>
      )}

      <BookingForm
        destinations={destinations}
        preselectedSlug={preselectedSlug}
        defaultRequirements={`Interested in: ${packageTitle}`}
        trigger={
          <Button className="w-full bg-brand-orange text-white hover:bg-brand-orange/90 rounded-md font-semibold py-6 text-base">
            {t("planThisTrip")}
          </Button>
        }
      />

      <p className="mt-3 text-xs text-muted-foreground text-center">{t("enquiryNote")}</p>
    </div>
  )
}
