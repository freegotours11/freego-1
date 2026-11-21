import type { Metadata } from "next"

export function localizedAlternates(locale: string, pathname: string): Metadata["alternates"] {
  const path = pathname === "/" ? "" : pathname

  return {
    canonical: `/${locale}${path}`,
    languages: {
      en: `/en${path}`,
      ar: `/ar${path}`,
      "x-default": `/en${path}`,
    },
  }
}
