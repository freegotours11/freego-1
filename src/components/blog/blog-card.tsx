"use client"

import Image from "next/image"
import { Link } from "@/i18n/navigation"
import { ArrowUpLeft, ArrowUpRight } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { urlFor } from "@/lib/sanity/image"
import { localizedField } from "@/lib/i18n/localized-field"
import type { Post } from "@/lib/sanity/fetch"
import { cn } from "@/lib/utils"
import { intlTag } from "@/lib/i18n/format"

const PLACEHOLDER = "/insider3.png"

export function formatDate(value: string | undefined, locale: string) {
  if (!value) return ""
  try {
    return new Date(value).toLocaleDateString(intlTag(locale), {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  } catch {
    return ""
  }
}

export default function BlogCard({
  post,
  featured = false,
}: {
  post: Post
  featured?: boolean
}) {
  const locale = useLocale()
  const t = useTranslations("blog")
  const title = localizedField(post, "title", locale)
  const excerpt = localizedField(post, "excerpt", locale)
  const image = post.coverImage ? urlFor(post.coverImage).url() : PLACEHOLDER
  const date = formatDate(post.publishedAt, locale)

  return (
    <Link
      href={`/blog/${post.slug.current}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2",
        featured && "md:grid md:grid-cols-[1.05fr_0.95fr]",
      )}
    >
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden",
          featured && "md:aspect-auto md:min-h-[22rem]",
        )}
      >
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {post.tags && post.tags.length > 0 && (
          <span className="absolute start-4 top-4 inline-flex items-center rounded-sm bg-brand-green-solid px-2.5 py-1 text-[11px] font-medium text-white">
            {post.tags[0]}
          </span>
        )}
        {featured && (
          <span className="absolute end-4 top-4 rounded-sm bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            {t("latestArticle")}
          </span>
        )}
      </div>
      <div className={cn("flex flex-1 flex-col p-5", featured && "md:justify-center md:p-8 lg:p-10")}>
        {date && (
          <span className="mb-2 text-xs text-muted-foreground">{date}</span>
        )}
        <h3 className={cn("mb-2 line-clamp-2 font-card-title text-lg leading-snug text-card-foreground md:text-xl", featured && "md:text-3xl")}>
          {title}
        </h3>
        {excerpt && (
          <p className={cn("line-clamp-3 text-sm leading-6 text-muted-foreground", featured && "md:line-clamp-4 md:text-base md:leading-7")}>
            {excerpt}
          </p>
        )}
        {featured && (
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-green transition-colors group-hover:text-brand-orange">
            {t("readArticle")}
            {locale === "ar" ? (
              <ArrowUpLeft aria-hidden="true" className="size-4" />
            ) : (
              <ArrowUpRight aria-hidden="true" className="size-4" />
            )}
          </span>
        )}
      </div>
    </Link>
  )
}
