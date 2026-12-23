// "Departure" is free text typed in Sanity ("From Aswan", "Monday Luxor/Aswan").
// Translate the words we know; anything else is left as typed.
const WORDS: Record<string, [ar: string, es: string, fr: string, de: string]> = {
  "luxor countryside": ["ريف الأقصر", "Campiña de Luxor", "Campagne de Louxor", "Umland von Luxor"],
  "abu simbel": ["أبو سمبل", "Abu Simbel", "Abou Simbel", "Abu Simbel"],
  "kom ombo": ["كوم أمبو", "Kom Ombo", "Kom Ombo", "Kom Ombo"],
  aswan: ["أسوان", "Asuán", "Assouan", "Assuan"],
  luxor: ["الأقصر", "Lúxor", "Louxor", "Luxor"],
  cairo: ["القاهرة", "El Cairo", "Le Caire", "Kairo"],
  giza: ["الجيزة", "Guiza", "Gizeh", "Gizeh"],
  hurghada: ["الغردقة", "Hurghada", "Hurghada", "Hurghada"],
  edfu: ["إدفو", "Edfu", "Edfou", "Edfu"],
  monday: ["الاثنين", "Lunes", "Lundi", "Montag"],
  wednesday: ["الأربعاء", "Miércoles", "Mercredi", "Mittwoch"],
  thursday: ["الخميس", "Jueves", "Jeudi", "Donnerstag"],
  friday: ["الجمعة", "Viernes", "Vendredi", "Freitag"],
  saturday: ["السبت", "Sábado", "Samedi", "Samstag"],
  nights: ["ليالٍ", "noches", "nuits", "Nächte"],
  from: ["من", "desde", "de", "ab"],
  or: ["أو", "o", "ou", "oder"],
}
const LOCALES = ["ar", "es", "fr", "de"]
const PATTERN = new RegExp(`\\b(${Object.keys(WORDS).join("|")})\\b`, "gi")

export function localizedDeparture(value: string, locale: string): string {
  const index = LOCALES.indexOf(locale)
  const text = value.trim()
  if (index === -1) return text
  const translated = text.replace(PATTERN, (word) => WORDS[word.toLowerCase()][index])
  return translated.charAt(0).toUpperCase() + translated.slice(1)
}
