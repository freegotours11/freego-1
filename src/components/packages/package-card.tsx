"use client"
import Image from "next/image"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { TimerIcon, SewingPinFilledIcon, StarFilledIcon, PersonIcon } from "@radix-ui/react-icons"
import { urlFor } from "@/lib/sanity/image"
import { localizedField } from "@/lib/i18n/localized-field"
import type { Package } from "@/lib/sanity/fetch"

const TOUR_TYPE_LABEL_KEYS: Record<string, string> = {
  package: "ttPackage",
  multiDay: "ttMultiDay",
  dayTrip: "ttDayTrip",
  shoreExcursion: "ttShoreExcursion",
}
const GROUP_SIZE_LABEL_KEYS: Record<string, string> = {
  private: "gsPrivate",
  smallGroup: "gsSmallGroup",
}

export function PackageCard({ pkg, locale = "en" }: { pkg: Package; locale?: string }) {
  const t = useTranslations("explore")
  const tCommon = useTranslations("common")

  const imageUrl = pkg.image ? urlFor(pkg.image).url() : null
  const title = localizedField(pkg, "title", locale)
  const excerpt = localizedField(pkg, "excerpt", locale)
  const categoryTitle = pkg.category ? localizedField(pkg.category, "title", locale) : null
  const tourTypeLabel = pkg.tourType && TOUR_TYPE_LABEL_KEYS[pkg.tourType]
    ? t(TOUR_TYPE_LABEL_KEYS[pkg.tourType])
    : null
  const groupSizeLabel = pkg.groupSize && GROUP_SIZE_LABEL_KEYS[pkg.groupSize]
    ? t(GROUP_SIZE_LABEL_KEYS[pkg.groupSize])
    : null

  return (
    <div className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-shadow hover:shadow-md sm:flex-row">
      {/* Image */}
      <Link
        href={`/packages/${pkg.slug.current}`}
          className="relative h-52 shrink-0 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-orange sm:h-auto sm:w-64"
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={title}
            fill
            sizes="(min-width: 640px) 256px, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-muted" />
        )}
        {categoryTitle && (
          <span className="absolute top-3 start-3 bg-brand-red text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            {categoryTitle}
          </span>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-col gap-2 p-5 flex-1 min-w-0">
        {pkg.isBestSeller && (
          <span className="inline-flex items-center gap-1 self-start rounded-full bg-brand-peach/25 px-2.5 py-1 text-xs font-semibold text-accent-foreground">
            <StarFilledIcon className="w-3.5 h-3.5" /> {tCommon("bestSeller")}
          </span>
        )}
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-card-title text-lg leading-tight">
            <Link href={`/packages/${pkg.slug.current}`} className="rounded-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green">
              {title}
            </Link>
          </h3>
          {typeof pkg.rating === "number" && pkg.rating > 0 && (
            <span className="flex items-center gap-1 text-sm shrink-0">
              <StarFilledIcon className="w-4 h-4 text-brand-orange" />
              <span className="font-semibold">{pkg.rating.toFixed(1)}</span>
              {pkg.reviewsCount ? (
                <span className="text-muted-foreground">({pkg.reviewsCount})</span>
              ) : null}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
          {pkg.duration && (
            <span className="flex items-center gap-1">
              <TimerIcon className="w-4 h-4" /> {pkg.duration}
            </span>
          )}
          {pkg.departure && (
            <span className="flex items-center gap-1">
              <SewingPinFilledIcon className="w-4 h-4" /> {pkg.departure}
            </span>
          )}
          {groupSizeLabel && (
            <span className="flex items-center gap-1">
              <PersonIcon className="w-4 h-4" /> {groupSizeLabel}
            </span>
          )}
        </div>

        {excerpt && (
          <p className="text-sm text-muted-foreground line-clamp-2">{excerpt}</p>
        )}

        <div className="flex flex-wrap gap-2 mt-1">
          {tourTypeLabel && (
            <span className="bg-accent/60 text-accent-foreground text-xs px-2.5 py-1 rounded-full">
              {tourTypeLabel}
            </span>
          )}
        </div>

        <div className="flex items-end justify-between gap-3 mt-auto pt-3">
          <div className="flex flex-col">
            {pkg.price && (
              <>
                <span className="text-xs text-muted-foreground">{t("from")}</span>
                <span className="font-semibold text-brand-red text-lg leading-none">{pkg.price}</span>
              </>
            )}
          </div>
          <Link
            href={`/packages/${pkg.slug.current}`}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-orange px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-orange/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2"
          >
            {tCommon("viewDetails")}
          </Link>
        </div>
      </div>
    </div>
  )
}
