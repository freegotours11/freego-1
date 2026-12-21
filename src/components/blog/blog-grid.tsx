"use client"

import { intlTag } from "@/lib/i18n/format"
import { useMemo, useState } from "react"
import { useLocale, useTranslations } from "next-intl"
import { MagnifyingGlassIcon } from "@radix-ui/react-icons"
import { SearchX } from "lucide-react"
import { cn } from "@/lib/utils"
import { localizedField } from "@/lib/i18n/localized-field"
import { useDebounce } from "@/lib/hooks/use-debounce"
import type { Post } from "@/lib/sanity/fetch"
import BlogCard from "./blog-card"

export default function BlogGrid({ posts }: { posts: Post[] }) {
  const t = useTranslations("blog")
  const locale = useLocale()
  const [inputValue, setInputValue] = useState("")
  const query = useDebounce(inputValue, 300)
  const [activeTag, setActiveTag] = useState<string>("")

  const tags = useMemo(() => {
    const set = new Set<string>()
    for (const p of posts) {
      for (const tag of p.tags || []) set.add(tag)
    }
    return Array.from(set)
  }, [posts])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return posts.filter((p) => {
      if (activeTag && !(p.tags || []).includes(activeTag)) return false
      if (q) {
        const title = localizedField(p, "title", locale).toLowerCase()
        const excerpt = localizedField(p, "excerpt", locale).toLowerCase()
        if (!title.includes(q) && !excerpt.includes(q)) return false
      }
      return true
    })
  }, [posts, query, activeTag, locale])
  const formattedCount = new Intl.NumberFormat(intlTag(locale)).format(filtered.length)

  return (
    <div className="space-y-8 md:space-y-10">
      <section
        aria-label={t("searchPlaceholder")}
        className="space-y-5 border-b border-border pb-6"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <MagnifyingGlassIcon className="absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              placeholder={t("searchPlaceholder")}
              aria-label={t("searchPlaceholder")}
              className="w-full rounded-md border border-border bg-card py-3 pe-3 ps-9 text-sm shadow-sm outline-none transition-shadow placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-brand-green/50"
            />
          </div>
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {t("articleCount", { count: formattedCount })}
          </p>
        </div>

        {tags.length > 0 && (
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            <TagChip
              label={t("allTopics")}
              active={activeTag === ""}
              onClick={() => setActiveTag("")}
            />
            {tags.map((tag) => (
              <TagChip
                key={tag}
                label={tag}
                active={activeTag === tag}
                onClick={() => setActiveTag((current) => (current === tag ? "" : tag))}
              />
            ))}
          </div>
        )}
      </section>

      {filtered.length === 0 ? (
        <div className="flex min-h-64 flex-col items-center justify-center border-y border-border px-4 py-12 text-center">
          <SearchX aria-hidden="true" className="mb-4 size-8 text-muted-foreground" />
          <p className="font-display text-xl">{t("noResults")}</p>
          <button
            type="button"
            onClick={() => {
              setInputValue("")
              setActiveTag("")
            }}
            className="mt-4 rounded-sm text-sm font-medium text-brand-green underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-4"
          >
            {t("clearFilters")}
          </button>
        </div>
      ) : (
        <div className="space-y-6 md:space-y-8">
          <BlogCard post={filtered[0]} featured />
          {filtered.length > 1 && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {filtered.slice(1).map((post) => (
                <BlogCard key={post._id} post={post} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function TagChip({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "shrink-0 rounded-md border px-3 py-2 text-sm transition-colors",
        active
          ? "border-brand-green bg-brand-green-solid text-white"
          : "border-border bg-card text-muted-foreground hover:border-brand-green/50 hover:text-foreground",
      )}
    >
      {label}
    </button>
  )
}
