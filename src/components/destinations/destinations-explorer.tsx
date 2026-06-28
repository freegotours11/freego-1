"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { MagnifyingGlassIcon } from "@radix-ui/react-icons"
import { WobbleCard } from "@/components/ui/wobble-card"
import { urlFor } from "@/lib/sanity/image"
import { localizedField } from "@/lib/i18n/localized-field"
import { useDebounce } from "@/lib/hooks/use-debounce"
import type { Destination } from "@/lib/sanity/fetch"

type SortKey = "featured" | "az"

interface DestinationsExplorerProps {
  destinations: Destination[]
  locale?: string
}

export default function DestinationsExplorer({
  destinations,
  locale = "en",
}: DestinationsExplorerProps) {
  const t = useTranslations("destinationsPage")
  const [inputValue, setInputValue] = useState("")
  const query = useDebounce(inputValue, 300)
  const [sort, setSort] = useState<SortKey>("featured")

  const items = useMemo(() => {
    const mapped = destinations
      .filter((d) => d.slug?.current)
      .map((d) => ({
        _id: d._id,
        title: localizedField(d, "title", locale),
        description: localizedField(d, "description", locale),
        image: d.image ? urlFor(d.image).url() : "/insider1.png",
        slug: d.slug!.current,
        order: typeof d.order === "number" ? d.order : Infinity,
      }))

    const q = query.trim().toLowerCase()
    const filtered = q
      ? mapped.filter((m) => m.title.toLowerCase().includes(q))
      : mapped

    const sorted = [...filtered]
    if (sort === "az") {
      sorted.sort((a, b) => a.title.localeCompare(b.title))
    } else {
      sorted.sort((a, b) => a.order - b.order)
    }
    return sorted
  }, [destinations, locale, query, sort])

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
        <div className="relative w-full sm:max-w-xs">
          <MagnifyingGlassIcon className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className="w-full rounded-md border border-border bg-background ps-9 pe-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/40"
          />
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <p className="text-sm text-muted-foreground hidden sm:block">
            {t("resultsCount", { count: items.length })}
          </p>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-md border border-border bg-background px-3 py-2 text-sm"
          >
            <option value="featured">{t("sortFeatured")}</option>
            <option value="az">{t("sortAZ")}</option>
          </select>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <p>{t("noResults")}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => (
            <WobbleCard
              key={item._id}
              containerClassName="rounded-lg"
              className="h-full"
            >
              <DestinationCard item={item} />
            </WobbleCard>
          ))}
        </div>
      )}
    </div>
  )
}

function DestinationCard({
  item,
}: {
  item: { title: string; description: string; image: string; slug: string }
}) {
  return (
    <Link
      href={`/destinations/${item.slug}`}
      className="relative block group cursor-pointer overflow-hidden w-full h-72 md:h-80"
    >
      <Image
        src={item.image}
        alt={item.title}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-black/30" />
      <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8">
        <h3 className="font-card-title text-xl md:text-2xl lg:text-3xl text-white text-center">
          {item.title}
        </h3>
        <p className="text-sm md:text-base text-white/90 text-center leading-relaxed line-clamp-3">
          {item.description}
        </p>
      </div>
    </Link>
  )
}
