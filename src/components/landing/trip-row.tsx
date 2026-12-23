import { Link } from "@/i18n/navigation"
import { PackageCard } from "@/components/packages/package-card"
import type { Package } from "@/lib/sanity/fetch"

export default function TripRow({ title, href, linkLabel, packages, locale }: {
  title: string
  href: string
  linkLabel: string
  packages: Package[]
  locale: string
}) {
  if (packages.length === 0) return null
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 md:px-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-display text-3xl md:text-4xl">{title}</h2>
        <Link href={href} className="inline-flex min-h-11 items-center underline">{linkLabel}</Link>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {packages.map((p) => (
          <PackageCard key={p._id} pkg={p} locale={locale} layout="grid" />
        ))}
      </div>
    </section>
  )
}
