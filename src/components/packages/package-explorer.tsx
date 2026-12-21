"use client"
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMemo, useState } from "react"
import { useTranslations } from "next-intl"
import { MixerHorizontalIcon } from "@radix-ui/react-icons"
import { cn } from "@/lib/utils"
import { localizedField } from "@/lib/i18n/localized-field"
import type { Package } from "@/lib/sanity/fetch"
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet"
import { PackageCard } from "./package-card"

type SortKey =
  | "recommended"
  | "priceLow"
  | "priceHigh"
  | "durationShort"
  | "durationLong"

const DURATION_BUCKETS = [
  { id: "1", min: 1, maxExclusive: 2 },
  { id: "2-5", min: 2, maxExclusive: 6 },
  { id: "6-10", min: 6, maxExclusive: 11 },
  { id: "11-14", min: 11, maxExclusive: 15 },
  { id: "15+", min: 15 },
] as const

const PRICE_BUCKETS = [
  { id: "<500", min: 0, maxExclusive: 500 },
  { id: "500-1000", min: 500, maxExclusive: 1000 },
  { id: "1000-2000", min: 1000, maxExclusive: 2000 },
  { id: "2000+", min: 2000 },
] as const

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

function toggle<T>(arr: T[], val: T): T[] {
  return arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]
}

function FilterSection({
  title,
  children,
  className,
}: {
  title: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("border-b border-border py-4 first:pt-0", className)}>
      <h4 className="font-tagline text-sm mb-3">{title}</h4>
      <div className="space-y-1.5">{children}</div>
    </div>
  )
}

function CheckRow({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: () => void
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onChange}
      aria-pressed={checked}
      className="group flex min-h-11 w-full items-center gap-2.5 rounded-md py-1 text-start text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
    >
      <span
        className={cn(
          "w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors",
          checked
            ? "bg-brand-green-solid border-brand-green"
            : "border-border group-hover:border-brand-green/50",
        )}
      >
        {checked && (
          <svg viewBox="0 0 12 12" className="w-3 h-3 text-white" fill="none">
            <path
              d="M2.5 6.5l2.5 2.5 4.5-5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      <span className={cn(checked && "font-medium")}>{label}</span>
    </button>
  )
}


/** How many cards in the list may show the "Best Seller" badge. */
const MAX_BEST_SELLER_BADGES = 4

export default function PackageExplorer({
  packages,
  locale = "en",
  layout = "list",
}: {
  packages: Package[]
  locale?: string
  layout?: "list" | "grid"
}) {
  const t = useTranslations("explore")
  const isRtl = locale === "ar"

  const [tourTypes, setTourTypes] = useState<string[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [groupSizes, setGroupSizes] = useState<string[]>([])
  const [durationBucket, setDurationBucket] = useState<string>("")
  const [priceBucket, setPriceBucket] = useState<string>("")
  const [sort, setSort] = useState<SortKey>("recommended")
  const [mobileOpen, setMobileOpen] = useState(false)

  // A "Best Seller" badge on every other card means nothing, so only the
  // top few best sellers (by the order set in the Studio) carry it.
  const badgedBestSellers = useMemo(
    () =>
      new Set(
        packages
          .filter((p) => p.isBestSeller)
          .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity))
          .slice(0, MAX_BEST_SELLER_BADGES)
          .map((p) => p._id),
      ),
    [packages],
  )

  // Derive available filter options from the data
  const availableTourTypes = useMemo(
    () =>
      Array.from(
        new Set(packages.map((p) => p.tourType).filter(Boolean)),
      ) as string[],
    [packages],
  )
  const availableGroupSizes = useMemo(
    () =>
      Array.from(
        new Set(packages.map((p) => p.groupSize).filter(Boolean)),
      ) as string[],
    [packages],
  )
  const availableCategories = useMemo(() => {
    const map = new Map<string, string>()
    for (const p of packages) {
      if (p.category?.slug?.current) {
        map.set(
          p.category.slug.current,
          localizedField(p.category, "title", locale),
        )
      }
    }
    return Array.from(map, ([slug, title]) => ({ slug, title }))
  }, [packages, locale])

  const filtered = useMemo(() => {
    const result = packages.filter((p) => {
      if (tourTypes.length && !(p.tourType && tourTypes.includes(p.tourType)))
        return false
      if (
        groupSizes.length &&
        !(p.groupSize && groupSizes.includes(p.groupSize))
      )
        return false
      if (
        categories.length &&
        !(
          p.category?.slug?.current &&
          categories.includes(p.category.slug.current)
        )
      )
        return false
      if (durationBucket) {
        const b = DURATION_BUCKETS.find((x) => x.id === durationBucket)
        if (!b || typeof p.durationDays !== "number") return false
        if (
          p.durationDays < b.min ||
          ("maxExclusive" in b && p.durationDays >= b.maxExclusive)
        ) return false
      }
      if (priceBucket) {
        const b = PRICE_BUCKETS.find((x) => x.id === priceBucket)
        if (!b || typeof p.priceFrom !== "number") return false
        if (
          p.priceFrom < b.min ||
          ("maxExclusive" in b && p.priceFrom >= b.maxExclusive)
        ) return false
      }
      return true
    })

    const num = (v: number | undefined, fallback: number) =>
      typeof v === "number" ? v : fallback
    const sorted = [...result]
    switch (sort) {
      case "priceLow":
        sorted.sort(
          (a, b) => num(a.priceFrom, Infinity) - num(b.priceFrom, Infinity),
        )
        break
      case "priceHigh":
        sorted.sort(
          (a, b) => num(b.priceFrom, -Infinity) - num(a.priceFrom, -Infinity),
        )
        break
      case "durationShort":
        sorted.sort(
          (a, b) =>
            num(a.durationDays, Infinity) - num(b.durationDays, Infinity),
        )
        break
      case "durationLong":
        sorted.sort(
          (a, b) =>
            num(b.durationDays, -Infinity) - num(a.durationDays, -Infinity),
        )
        break
      default:
        sorted.sort((a, b) => num(a.order, Infinity) - num(b.order, Infinity))
    }
    return sorted
  }, [
    packages,
    tourTypes,
    groupSizes,
    categories,
    durationBucket,
    priceBucket,
    sort,
  ])

  const hasActiveFilters =
    tourTypes.length > 0 ||
    groupSizes.length > 0 ||
    categories.length > 0 ||
    !!durationBucket ||
    !!priceBucket
  const activeFilterCount =
    tourTypes.length +
    groupSizes.length +
    categories.length +
    Number(!!durationBucket) +
    Number(!!priceBucket)

  function clearAll() {
    setTourTypes([])
    setGroupSizes([])
    setCategories([])
    setDurationBucket("")
    setPriceBucket("")
  }

  const sidebar = (
    <div className="space-y-0">
      <div className="flex items-center justify-between pb-2">
        <h3 className="font-display text-lg">{t("filters")}</h3>
        {hasActiveFilters && (
          <button
            onClick={clearAll}
            className="text-xs text-brand-green hover:underline"
          >
            {t("clearAll")}
          </button>
        )}
      </div>

      {availableCategories.length > 0 && (
        <FilterSection title={t("theme")}>
          {availableCategories.map((c) => (
            <CheckRow
              key={c.slug}
              checked={categories.includes(c.slug)}
              onChange={() => setCategories((s) => toggle(s, c.slug))}
              label={c.title}
            />
          ))}
        </FilterSection>
      )}

      {availableTourTypes.length > 0 && (
        <FilterSection title={t("tripType")}>
          {availableTourTypes.map((tt) => (
            <CheckRow
              key={tt}
              checked={tourTypes.includes(tt)}
              onChange={() => setTourTypes((s) => toggle(s, tt))}
              label={
                TOUR_TYPE_LABEL_KEYS[tt] ? t(TOUR_TYPE_LABEL_KEYS[tt]) : tt
              }
            />
          ))}
        </FilterSection>
      )}

      <FilterSection title={t("duration")}>
        <CheckRow
          checked={!durationBucket}
          onChange={() => setDurationBucket("")}
          label={t("any")}
        />
        {DURATION_BUCKETS.map((b) => (
          <CheckRow
            key={b.id}
            checked={durationBucket === b.id}
            onChange={() => setDurationBucket((s) => (s === b.id ? "" : b.id))}
            label={t(`dur_${b.id}` as any)}
          />
        ))}
      </FilterSection>

      <FilterSection title={t("price")}>
        <CheckRow
          checked={!priceBucket}
          onChange={() => setPriceBucket("")}
          label={t("any")}
        />
        {PRICE_BUCKETS.map((b) => (
          <CheckRow
            key={b.id}
            checked={priceBucket === b.id}
            onChange={() => setPriceBucket((s) => (s === b.id ? "" : b.id))}
            label={t(`price_${b.id}` as any)}
          />
        ))}
      </FilterSection>

      {availableGroupSizes.length > 0 && (
        <FilterSection title={t("groupSize")} className="border-b-0">
          {availableGroupSizes.map((gs) => (
            <CheckRow
              key={gs}
              checked={groupSizes.includes(gs)}
              onChange={() => setGroupSizes((s) => toggle(s, gs))}
              label={
                GROUP_SIZE_LABEL_KEYS[gs] ? t(GROUP_SIZE_LABEL_KEYS[gs]) : gs
              }
            />
          ))}
        </FilterSection>
      )}
    </div>
  )

  return (
    <div className="flex flex-col gap-4">
      <div className="flex-1 min-w-0">
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
          <p className="text-sm text-muted-foreground">
            {t("resultsCount", { count: filtered.length })}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-sm transition-colors hover:border-brand-green/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
            >
              <MixerHorizontalIcon className="w-4 h-4" /> {t("filters")}
              {activeFilterCount > 0 && (
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-brand-green-solid text-xs font-semibold text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>
            <label className="text-sm text-muted-foreground hidden sm:inline">
              {t("sortBy")}
            </label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              aria-label={t("sortBy")}
              className="min-h-11 rounded-md border border-border bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
            >
              <option value="recommended">{t("sortRecommended")}</option>
              <option value="priceLow">{t("sortPriceLow")}</option>
              <option value="priceHigh">{t("sortPriceHigh")}</option>
              <option value="durationShort">{t("sortDurationShort")}</option>
              <option value="durationLong">{t("sortDurationLong")}</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <p>{t("noResults")}</p>
            {hasActiveFilters && (
              <button
                onClick={clearAll}
                className="mt-3 text-brand-green hover:underline text-sm"
              >
                {t("clearAll")}
              </button>
            )}
          </div>
        ) : (
          <div
            className={cn(
              layout === "grid"
                ? "grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
                : "flex flex-col gap-5",
            )}
          >
            {filtered.map((pkg) => (
              <PackageCard
                key={pkg._id}
                pkg={pkg}
                locale={locale}
                layout={layout}
                showBestSellerBadge={badgedBestSellers.has(pkg._id)}
              />
            ))}
          </div>
        )}
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side={isRtl ? "right" : "left"}
          className="w-[85%] max-w-sm p-5 overflow-y-auto flex flex-col gap-4 z-5001"
        >
          {sidebar}
          <SheetFooter className="p-0">
            <SheetClose asChild>
              <button
                type="button"
                className="w-full rounded-md bg-brand-orange-solid text-white font-semibold py-2.5"
              >
                {t("showResults", { count: filtered.length })}
              </button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  )
}
