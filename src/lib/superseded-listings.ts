/**
 * Destination slugs whose own page was superseded by the category page of the
 * same name, mapped to that category slug.
 *
 * "Nile Cruises" existed as both a destination and a category. Both pages were
 * indexable, both were in the sitemap, and both listed the same ships, so they
 * competed for the same searches. The category page is the commercial target.
 *
 * The destination document itself stays: the cruise packages reference it and
 * the homepage grid is built from it. Only its page is redirected, kept out of
 * the sitemap, and linked past.
 */
export const DESTINATION_SUPERSEDED_BY_CATEGORY: Record<string, string> = {
  "nile-cruises": "nile-cruises",
}

/**
 * Locale-relative href for a destination, pointing at the category page where
 * one has superseded it. Use this instead of building `/destinations/<slug>`
 * by hand, so internal links never land on a redirect.
 */
export function destinationHref(slug: string) {
  const category = DESTINATION_SUPERSEDED_BY_CATEGORY[slug]
  return category ? `/categories/${category}` : `/destinations/${slug}`
}
