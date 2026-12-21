import { defineRouting } from "next-intl/routing"

export const routing = defineRouting({
  locales: ["en", "ar", "es", "fr", "de"],
  defaultLocale: "en",
  localePrefix: "always",
  // Page <head> and the sitemap already carry hreflang (x-default = /en). The middleware's
  // Link header pointed x-default at the unprefixed URL, which contradicted them.
  alternateLinks: false,
})

export type Locale = (typeof routing.locales)[number]

/**
 * Locales whose pages are submitted to search engines (sitemap, hreflang, indexable).
 * es/fr/de exist as pages but stay noindex until their CMS content is translated, so
 * Google never indexes "Spanish" URLs whose body is still English. Add a locale here
 * once its content is ready.
 */
export const INDEXABLE_LOCALES: readonly Locale[] = ["en", "ar"]

export const LOCALE_LABELS: Record<Locale, { short: string; name: string; og: string }> = {
  en: { short: "EN", name: "English", og: "en_US" },
  ar: { short: "AR", name: "العربية", og: "ar_EG" },
  es: { short: "ES", name: "Español", og: "es_ES" },
  fr: { short: "FR", name: "Français", og: "fr_FR" },
  de: { short: "DE", name: "Deutsch", og: "de_DE" },
}
