"use client"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import type { FaqItem } from "@/lib/sanity/fetch"

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  if (!items.length) return null
  return (
    <Accordion type="multiple" className="border border-border rounded-xl px-4">
      {items.map((f, i) => (
        <AccordionItem key={i} value={`faq-${i}`}>
          <AccordionTrigger className="text-base text-start">{f.question}</AccordionTrigger>
          <AccordionContent forceMount className="text-sm text-muted-foreground whitespace-pre-line">
            {f.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
