/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * Returns the Arabic version of a field when locale is 'ar',
 * falling back to the English (default) field value.
 */
export function localizedField<T extends Record<string, any>>(
  item: T,
  field: string,
  locale: string,
): string {
  if (locale === "ar") {
    const arValue = item[`${field}_ar`]
    if (arValue && typeof arValue === "string" && arValue.trim() !== "") {
      return arValue
    }
  }
  return item[field] ?? ""
}

/**
 * Returns the Arabic version of a Portable Text (block array) field when locale is 'ar',
 * falling back to the English (default) field value.
 */
export function localizedBlockField<T extends Record<string, any>>(
  item: T,
  field: string,
  locale: string,
): any[] | undefined {
  if (locale === "ar") {
    const arValue = item[`${field}_ar`]
    if (Array.isArray(arValue) && arValue.length > 0) {
      return arValue
    }
  }
  return item[field]
}

/**
 * Returns the Arabic version of an array field (strings or objects, e.g. highlights,
 * included/excluded, itinerary) when locale is 'ar', falling back to the English field.
 */
export function localizedArray<T extends Record<string, any>, V = any>(
  item: T,
  field: string,
  locale: string,
): V[] {
  if (locale === "ar") {
    const arValue = item[`${field}_ar`]
    if (Array.isArray(arValue) && arValue.length > 0) {
      return arValue as V[]
    }
  }
  const value = item[field]
  return Array.isArray(value) ? (value as V[]) : []
}
