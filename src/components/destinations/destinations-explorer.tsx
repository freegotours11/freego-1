"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import { Link } from "@/i18n/navigation"
import { useTranslations } from "next-intl"
import { MagnifyingGlassIcon } from "@radix-ui/react-icons"
import { WobbleCard } from "@/components/ui/wobble-card"
import { urlForOptimized } from "@/lib/sanity/image"
import { localizedField } from "@/lib/i18n/localized-field"
import { useDebounce } from "@/lib/hooks/use-debounce"
import type { Destination } from "@/lib/sanity/fetch"
import { useDestinationHoverVideo } from "./use-destination-hover-video"
import { cn } from "@/lib/utils"
import { destinationHref } from "@/lib/superseded-listings"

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
        image: d.image
          ? urlForOptimized(d.image, 1200)
          : "/insider1.png",
        video: d.hoverVideo?.asset?.url,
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
            id="destination-search"
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchPlaceholder")}
            className="min-h-11 w-full rounded-lg border border-border bg-background ps-9 pe-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-brand-green/50"
          />
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <p className="text-sm text-muted-foreground">
            {t("resultsCount", { count: items.length })}
          </p>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            aria-label={t("sortLabel")}
            className="min-h-11 rounded-lg border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-brand-green/50"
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
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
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
  item: {
    title: string
    description: string
    image: string
    video?: string
    slug: string
  }
}) {
  const {
    videoRef,
    isPlaying,
    play,
    pause,
    onVideoPlay,
    onVideoPause,
  } = useDestinationHoverVideo()

  return (
    <Link
      href={destinationHref(item.slug)}
      className="group relative block h-80 w-full cursor-pointer overflow-hidden rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 md:h-96"
      onMouseEnter={play}
      onMouseLeave={pause}
      onFocus={play}
      onBlur={pause}
    >
      <Image
        src={item.image}
        alt={item.title}
        fill
        className={cn(
          "object-cover transition-all duration-500 group-hover:scale-105",
          isPlaying ? "opacity-0" : "opacity-100",
        )}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
      {item.video && (
        <video
          ref={videoRef}
          src={item.video}
          poster={item.image}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onPlay={onVideoPlay}
          onPause={onVideoPause}
          className={cn(
            "absolute inset-0 size-full object-cover transition-opacity duration-500",
            isPlaying ? "opacity-100" : "opacity-0",
          )}
        />
      )}
      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-black/30" />
      <div className="absolute inset-0 flex flex-col justify-end gap-3 p-6 md:p-8">
        <h3 className="font-card-title text-start text-xl text-white md:text-2xl lg:text-3xl">
          {item.title}
        </h3>
        <p className="line-clamp-3 text-start text-sm leading-relaxed text-white/90 md:text-base">
          {item.description}
        </p>
      </div>
    </Link>
  )
}
