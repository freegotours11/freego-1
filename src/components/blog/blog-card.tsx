"use client"

import Image from "next/image"
import Link from "next/link"
import { useLocale } from "next-intl"
import { urlFor } from "@/lib/sanity/image"
import { localizedField } from "@/lib/i18n/localized-field"
import type { Post } from "@/lib/sanity/fetch"

const PLACEHOLDER = "/insider3.png"

export function formatDate(value: string | undefined, locale: string) {
  if (!value) return ""
  try {
    return new Date(value).toLocaleDateString(locale === "ar" ? "ar-EG" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  } catch {
    return ""
  }
}

export default function BlogCard({ post }: { post: Post }) {
  const locale = useLocale()
  const title = localizedField(post, "title", locale)
  const excerpt = localizedField(post, "excerpt", locale)
  const image = post.coverImage ? urlFor(post.coverImage).url() : PLACEHOLDER
  const date = formatDate(post.publishedAt, locale)

  return (
    <Link
      href={`/blog/${post.slug.current}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {post.tags && post.tags.length > 0 && (
          <span className="absolute top-3 start-3 inline-flex items-center rounded-full bg-brand-red text-white text-[11px] font-medium px-2.5 py-1">
            {post.tags[0]}
          </span>
        )}
      </div>
      <div className="flex flex-col flex-1 p-5">
        {date && (
          <span className="text-xs text-muted-foreground mb-2">{date}</span>
        )}
        <h3 className="font-card-title text-lg md:text-xl text-card-foreground leading-snug mb-2 line-clamp-2">
          {title}
        </h3>
        {excerpt && (
          <p className="text-sm text-muted-foreground line-clamp-3">{excerpt}</p>
        )}
      </div>
    </Link>
  )
}
