"use client"
import Image from "next/image"
import { Link } from "@/i18n/navigation"
import { useTranslations } from "next-intl"
import { TimerIcon, SewingPinFilledIcon, StarFilledIcon, PersonIcon } from "@radix-ui/react-icons"
import { urlFor } from "@/lib/sanity/image"
import { stripFromPrefix } from "@/lib/contact"
import { localizedField } from "@/lib/i18n/localized-field"
import type { Package } from "@/lib/sanity/fetch"
import { cn } from "@/lib/utils"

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

export function PackageCard({
  pkg,
  locale = "en",
  layout = "list",
  showBestSellerBadge,
}: {
  pkg: Package
  locale?: string
  layout?: "list" | "grid"
  /** Lists decide which cards get the badge; on its own a card follows the Studio flag. */
  showBestSellerBadge?: boolean
}) {
  const t = useTranslations("explore")
  const tCommon = useTranslations("common")

  const imageUrl = pkg.image ? urlFor(pkg.image).url() : null
  const title = localizedField(pkg, "title", locale)
  const excerpt = localizedField(pkg, "excerpt", locale)
  const duration = localizedField(pkg, "duration", locale)
  const categoryTitle = pkg.category ? localizedField(pkg.category, "title", locale) : null
  const tourTypeLabel = pkg.tourType && TOUR_TYPE_LABEL_KEYS[pkg.tourType]
    ? t(TOUR_TYPE_LABEL_KEYS[pkg.tourType])
    : null
  const groupSizeLabel = pkg.groupSize && GROUP_SIZE_LABEL_KEYS[pkg.groupSize]
    ? t(GROUP_SIZE_LABEL_KEYS[pkg.groupSize])
    : null

  return (
    <article
      className={cn(
        "group flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-shadow hover:shadow-md",
        layout === "grid" ? "h-full" : "sm:flex-row",
      )}
    >
      {/* Image */}
      <Link
        href={`/packages/${pkg.slug.current}`}
        className={cn(
          "relative block shrink-0 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-green",
          layout === "grid"
            ? "aspect-[16/10] w-full"
            : "h-64 sm:h-auto sm:w-88",
        )}
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={title}
            fill
            sizes="(min-width: 640px) 352px, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-muted" />
        )}
        {categoryTitle && (
          <span className="absolute start-3 top-3 rounded-sm bg-brand-green px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
            {categoryTitle}
          </span>
        )}
      </Link>

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-4 sm:p-5">
        {(showBestSellerBadge ?? pkg.isBestSeller) && (
          <span className="inline-flex items-center gap-1 self-start rounded-sm bg-brand-peach/25 px-2.5 py-1 text-xs font-semibold text-accent-foreground">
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

        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
          {duration && (
            <span className="flex min-w-0 items-center gap-1">
              <TimerIcon className="w-4 h-4 shrink-0" /> <bdi className="truncate" title={duration}>{duration}</bdi>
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
          <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">{excerpt}</p>
        )}

        {/* The trip type only adds something when it isn't already the category on the image. */}
        {tourTypeLabel && !categoryTitle && (
          <div className="mt-1 flex flex-wrap gap-2">
            <span className="rounded-sm bg-accent/60 px-2.5 py-1 text-xs text-accent-foreground">
              {tourTypeLabel}
            </span>
          </div>
        )}

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-border pt-4">
          <div className="flex flex-col">
            {pkg.price ? (
              <>
                <span className="text-xs text-muted-foreground">{t("from")}</span>{" "}
                <span className="text-lg font-semibold leading-none text-brand-green">{stripFromPrefix(pkg.price)}</span>
              </>
            ) : (
              <span className="text-sm font-medium text-muted-foreground">{t("priceOnRequest")}</span>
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
    </article>
  )
}
