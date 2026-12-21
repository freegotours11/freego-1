import { ar, de, enGB, es, fr } from "date-fns/locale"
import type { Locale as DateFnsLocale } from "date-fns"

/** BCP 47 tag used for Intl number and date formatting, per site locale. */
const INTL_TAGS: Record<string, string> = {
  en: "en-US",
  ar: "ar-EG",
  es: "es-ES",
  fr: "fr-FR",
  de: "de-DE",
}

export function intlTag(locale: string) {
  return INTL_TAGS[locale] ?? "en-US"
}

const DATE_FNS: Record<string, DateFnsLocale> = { en: enGB, ar, es, fr, de }

/** date-fns locale for the calendar widget. */
export function dateFnsLocale(locale: string): DateFnsLocale {
  return DATE_FNS[locale] ?? enGB
}

export function isRtlLocale(locale: string) {
  return locale === "ar"
}
