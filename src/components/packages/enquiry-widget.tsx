"use client"
import { useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import BookingForm from "@/components/general/booking-form"
import { type PlanTripDestinationOption } from "@/components/general/plan-trip-form"
import { MessageCircle } from "lucide-react"
import { trackAnalyticsEvent } from "@/lib/analytics"
import { stripFromPrefix } from "@/lib/contact"

export default function EnquiryWidget({
  price,
  packageTitle,
  packageSlug,
  destinations,
  preselectedSlug,
  whatsappNumber,
}: {
  price?: string
  packageTitle: string
  packageSlug: string
  destinations?: PlanTripDestinationOption[]
  preselectedSlug?: string
  whatsappNumber?: string
}) {
  const t = useTranslations("packageDetail")
  const whatsappDigits = whatsappNumber?.replace(/\D/g, "")
  const whatsappHref =
    whatsappDigits && whatsappDigits.length >= 8
      ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(`Hi, I'm interested in ${packageTitle}`)}`
      : null
  const analyticsContext = {
    form_location: "package_detail",
    package_slug: packageSlug,
    package_name: packageTitle,
  }

  return (
    <div className="rounded-xl border border-border border-t-4 border-t-brand-orange bg-card p-5 shadow-md sm:p-6">
      {price && (
        <div className="mb-5 rounded-lg bg-accent/50 p-4">
          <span className="block text-xs text-muted-foreground uppercase tracking-wider">
            {t("from")}
          </span>{" "}
          <span className="text-3xl font-display text-brand-red">{stripFromPrefix(price)}</span>{" "}
          <span className="text-sm text-muted-foreground ms-1">{t("perPerson")}</span>
        </div>
      )}

      <BookingForm
        destinations={destinations}
        preselectedSlug={preselectedSlug}
        defaultRequirements={`Interested in: ${packageTitle}`}
        analyticsContext={analyticsContext}
        trigger={
          <Button className="w-full bg-brand-orange text-white hover:bg-brand-orange/90 rounded-md font-semibold py-6 text-base">
            {t("planThisTrip")}
          </Button>
        }
      />

      {whatsappHref && (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackAnalyticsEvent("contact_click", {
              ...analyticsContext,
              contact_method: "whatsapp",
            })
          }
          className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-[#25D366] px-4 py-2 text-sm font-semibold text-[#128C4A] transition-colors hover:bg-[#25D366]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
        >
          <MessageCircle className="h-4 w-4" />
          {t("askOnWhatsApp")}
        </a>
      )}

      <p className="mt-3 text-xs text-muted-foreground text-center">{t("enquiryNote")}</p>
    </div>
  )
}
