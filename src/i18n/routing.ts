import { defineRouting } from "next-intl/routing"

export const routing = defineRouting({
  locales: ["en", "ar"],
  defaultLocale: "en",
  localePrefix: "always",
  // Page <head> and the sitemap already carry hreflang (x-default = /en). The middleware's
  // Link header pointed x-default at the unprefixed URL, which contradicted them.
  alternateLinks: false,
})
