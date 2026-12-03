"use client"
import { useTranslations } from "next-intl"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import type { ItineraryDay } from "@/lib/sanity/fetch"

export default function ItineraryAccordion({ days }: { days: ItineraryDay[] }) {
  const t = useTranslations("packageDetail")
  if (!days.length) return null

  return (
    <Accordion type="multiple" className="border border-border rounded-xl px-4">
      {days.map((d, i) => (
        <AccordionItem key={i} value={`day-${i}`}>
          <AccordionTrigger className="text-base">
            <span>
              <span className="text-brand-green font-semibold me-1">
                {t("day")} {d.day ?? i + 1}
              </span>{" "}
              {d.title}
            </span>
          </AccordionTrigger>
          {/* forceMount keeps each day's details in the server-rendered HTML so search engines can read them */}
          <AccordionContent forceMount className="text-muted-foreground space-y-3">
            {d.description && <p className="whitespace-pre-line leading-relaxed">{d.description}</p>}
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
              {d.overnight && (
                <span>
                  <span className="font-medium text-foreground">{t("overnight")}:</span> {d.overnight}
                </span>
              )}
              {d.meals && (
                <span>
                  <span className="font-medium text-foreground">{t("meals")}:</span> {d.meals}
                </span>
              )}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
