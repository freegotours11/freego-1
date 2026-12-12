import type { PackageRef } from "@/lib/sanity/fetch"

/**
 * True when a destination or category page has no packages to show.
 * An empty package list means the CMS fetch probably failed, so nothing is
 * treated as empty then: a short outage must not noindex real pages.
 */
export function isEmptyListing(
  packages: PackageRef[],
  kind: "destination" | "category",
  slug: string,
) {
  return packages.length > 0 && !packages.some((p) => p[kind]?.slug?.current === slug)
}
