import Image from "next/image"
import { Link } from "@/i18n/navigation"

interface Breadcrumb {
  label: string
  href?: string
}

interface PageHeaderProps {
  eyebrow?: string
  heading: string
  description?: string
  image?: string
  breadcrumbs?: Breadcrumb[]
}

/**
 * Shared hero band for listing / index pages (Destinations, Experiences, Blog).
 * Mirrors the detail-page hero: full-width image with a dark gradient overlay
 * and white text, sized to clear the fixed navbar.
 */
export default function PageHeader({
  eyebrow,
  heading,
  description,
  image = "/hero3.jpg",
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <section className="relative w-full h-[42vh] min-h-[320px] md:h-[52vh] overflow-hidden">
      <Image
        src={image}
        alt={heading}
        fill
        fetchPriority="high" loading="eager"
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/50 to-black/35" />

      <div className="absolute inset-0 flex items-end">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8 pb-10 md:pb-14">
          {breadcrumbs && breadcrumbs.length > 0 && (
            <div className="flex items-center gap-2 text-sm text-white/70 mb-4 flex-wrap">
              {breadcrumbs.map((crumb, i) => (
                <span key={i} className="flex items-center gap-2">
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-white transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white">{crumb.label}</span>
                  )}
                  {i < breadcrumbs.length - 1 && <span>/</span>}
                </span>
              ))}
            </div>
          )}

          {eyebrow && (
            <span className="inline-block rounded-full bg-black/45 px-3 py-1 font-tagline text-xs text-brand-peach backdrop-blur-sm md:text-sm">
              {eyebrow}
            </span>
          )}
          <h1 className="font-display text-white text-4xl md:text-5xl lg:text-6xl mt-3 drop-shadow-2xl">
            {heading}
          </h1>
          {description && (
            <p className="mt-4 max-w-2xl text-white/90 text-base md:text-lg drop-shadow-lg">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
