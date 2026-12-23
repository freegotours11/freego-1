// One place for the fallback contact details. Sanity siteSettings is the source of
// truth; these are only used when a field is empty there.
export const DEFAULT_WHATSAPP_DIGITS = "201070731122"
export const DEFAULT_PHONE = `+${DEFAULT_WHATSAPP_DIGITS}`

/** wa.me wants digits only: country code, no "+", no spaces, no leading 0. */
export function whatsappDigits(value?: string | null) {
  const digits = value?.replace(/\D/g, "") ?? ""
  return digits.length >= 8 ? digits : DEFAULT_WHATSAPP_DIGITS
}

export function whatsappUrl(value?: string | null, text?: string) {
  const base = `https://wa.me/${whatsappDigits(value)}`
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}

/** Strips a leading "From" so the card label and the price never read "From From $85". */
export function stripFromPrefix(price: string) {
  // "$2530" -> "$2,530": add thousands separators to bare numbers.
  return price
    .replace(/^\s*from\s+/i, "")
    .replace(/\d{4,}/g, (n) => Number(n).toLocaleString("en-US"))
}

/** Short code added to the WhatsApp message so the team can tell which page and language it came from. */
export function enquiryRef(locale: string, slug: string) {
  return `${locale.toUpperCase()}-${slug}`
}
