import type { Package } from "@/lib/sanity/fetch"
import { clipText } from "@/lib/utils"

// Cards clamp the excerpt to two lines, so only a short version is sent to the browser.
export function forCards(packages: Package[]): Package[] {
  return packages.map((p) => ({
    ...p,
    // Cards show the excerpt only; the rich-text description in five languages stays on the server.
    description: undefined,
    description_ar: undefined,
    description_es: undefined,
    description_fr: undefined,
    description_de: undefined,
    excerpt: clipText(p.excerpt),
    excerpt_ar: clipText(p.excerpt_ar),
  }))
}
