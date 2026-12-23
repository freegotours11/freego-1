"use client"
import { useTranslations } from "next-intl"
import { MessageCircle } from "lucide-react"
import { trackAnalyticsEvent } from "@/lib/analytics"
import { whatsappUrl } from "@/lib/contact"
import { useWithAddOns } from "@/components/packages/add-ons"

/** Mobile-only bar pinned to the bottom of a tour page; opens WhatsApp with the tour name. */
export default function StickyWhatsAppBar({
  whatsappNumber,
  message,
  packageTitle,
  packageSlug,
}: {
  whatsappNumber?: string
  message: string
  packageTitle: string
  packageSlug: string
}) {
  const t = useTranslations("packageDetail")
  const withAddOns = useWithAddOns()
  const href = whatsappUrl(whatsappNumber, withAddOns(message))
  return (
    <div data-sticky-wa className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur lg:hidden">
      <a
        href={href}
        data-contact-tracked
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackAnalyticsEvent("contact_click", {
            form_location: "package_sticky_bar",
            package_slug: packageSlug,
            package_name: packageTitle,
            contact_method: "whatsapp",
          })
        }
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-green-solid px-4 text-base font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2"
      >
        <MessageCircle className="h-5 w-5" />
        {t("chatOnWhatsApp")}
      </a>
    </div>
  )
}
