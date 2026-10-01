"use client"

import { useMemo, useState } from "react"
import { useLocale, useTranslations } from "next-intl"
import { MagnifyingGlassIcon } from "@radix-ui/react-icons"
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

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-col gap-4 mb-8">
        <div className="relative w-full sm:max-w-xs">
          <MagnifyingGlassIcon className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchPlaceholder")}
            className="w-full rounded-md border border-border bg-background ps-9 pe-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/40"
          />
        </div>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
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
                onClick={() => setActiveTag((s) => (s === tag ? "" : tag))}
              />
            ))}
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <p>{t("noResults")}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((post) => (
            <BlogCard key={post._id} post={post} />
          ))}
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
        "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
        active
          ? "bg-brand-red border-brand-red text-white"
          : "border-border text-muted-foreground hover:border-brand-red/50 hover:text-foreground",
      )}
    >
      {label}
    </button>
  )
}
