/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * Returns the `<field>_<locale>` version of a field for a non-English locale,
 * falling back to the English (default) field value.
 */
export function localizedField<T extends Record<string, any>>(
  item: T,
  field: string,
  locale: string,
): string {
  if (locale !== "en") {
    const value = item[`${field}_${locale}`]
    if (value && typeof value === "string" && value.trim() !== "") {
      return value
    }
  }
  return item[field] ?? ""
}

/**
 * Returns the `<field>_<locale>` version of a Portable Text (block array) field,
 * falling back to the English (default) field value.
 */
export function localizedBlockField<T extends Record<string, any>>(
  item: T,
  field: string,
  locale: string,
): any[] | undefined {
  if (locale !== "en") {
    const value = item[`${field}_${locale}`]
    if (Array.isArray(value) && value.length > 0) {
      return value
    }
  }
  return item[field]
}

/**
 * Returns the `<field>_<locale>` version of an array field (strings or objects, e.g. highlights,
 * included/excluded, itinerary) for a non-English locale, falling back to the English field.
 */
export function localizedArray<T extends Record<string, any>, V = any>(
  item: T,
  field: string,
  locale: string,
): V[] {
  if (locale !== "en") {
    const value = item[`${field}_${locale}`]
    if (Array.isArray(value) && value.length > 0) {
      return value as V[]
    }
  }
  const value = item[field]
  return Array.isArray(value) ? (value as V[]) : []
}
