import Image from "next/image"
import Link from "next/link"
import { urlFor } from "@/lib/sanity/image"
import type { Package } from "@/lib/sanity/fetch"

export function BestSellerCard({ item }: { item: Package }) {
  const imageUrl = item.image ? urlFor(item.image).url() : null

  return (
    <Link href={`/packages/${item.slug.current}`} className="flex gap-3 group">
      <div className="relative w-20 h-16 rounded-lg overflow-hidden shrink-0">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-muted" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-medium leading-tight group-hover:underline line-clamp-2">
          {item.title}
        </h4>
        {item.duration && (
          <p className="text-xs text-muted-foreground mt-1">{item.duration}</p>
        )}
      </div>
    </Link>
  )
}
