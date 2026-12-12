"use client"
import { useEffect } from "react"
import { trackAnalyticsEvent } from "@/lib/analytics"

/**
 * Sends contact_click for every WhatsApp, phone and email link on the site.
 * Only the tour-page buttons used to send it, so WhatsApp clicks from the
 * homepage, contact, reviews and plan-your-trip pages never counted as leads.
 * Links that send their own contact_click carry data-contact-tracked and are skipped.
 */
function contactMethod(href: string): string | null {
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com|web\.whatsapp\.com)\//i.test(href)) {
    return "whatsapp"
  }
  if (href.startsWith("tel:")) return "phone"
  if (href.startsWith("mailto:")) return "email"
  return null
}

export default function ContactClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as Element | null
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null
      if (!link || link.hasAttribute("data-contact-tracked")) return
      const method = contactMethod(link.getAttribute("href") ?? "")
      if (!method) return
      trackAnalyticsEvent("contact_click", {
        contact_method: method,
        form_location: "site_link",
        page_path: window.location.pathname,
        link_text: link.textContent?.trim().slice(0, 100) || undefined,
      })
    }
    document.addEventListener("click", onClick, { capture: true })
    return () => document.removeEventListener("click", onClick, { capture: true })
  }, [])

  return null
}
