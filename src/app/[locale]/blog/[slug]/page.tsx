import { notFound } from "next/navigation"
import { intlTag } from "@/lib/i18n/format"
import ViewCounter from "@/components/general/view-counter"
import { Link } from "@/i18n/navigation"
import Image from "next/image"
import Navbar from "@/components/general/navbar"
import DeferredBg from "@/components/general/deferred-bg"
import Footer from "@/components/landing/footer"
import {
  getPostBySlug,
  getPosts,
  getDestinations,
  getSiteSettings,
  getPackagesByDestination,
} from "@/lib/sanity/fetch"
import { urlFor, urlForOg } from "@/lib/sanity/image"
import { PortableText } from "@portabletext/react"
import FaqAccordion from "@/components/packages/faq-accordion"
import type { FaqItem } from "@/lib/sanity/fetch"
import { ArrowLeftIcon, SewingPinFilledIcon } from "@radix-ui/react-icons"
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server"
import { localizedField, localizedBlockField, localizedArray } from "@/lib/i18n/localized-field"
import { serializeJsonLd } from "@/lib/utils"
import { breadcrumbJsonLd, pageMetadata } from "@/lib/i18n/metadata"
import { destinationHref } from "@/lib/superseded-listings"

export const revalidate = 3600

// Render on first visit, then serve from the cache and refresh in the background.
export async function generateStaticParams() {
  return []
}

function formatDate(value: string | undefined, locale: string) {
  if (!value) return ""
  try {
    return new Date(value).toLocaleDateString(
      intlTag(locale),
      { year: "numeric", month: "long", day: "numeric" },
    )
  } catch {
    return ""
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale: routeLocale, slug } = await params
  setRequestLocale(routeLocale)
  const locale = await getLocale()
  const post = await getPostBySlug(slug)
  if (!post) return { title: "Blog" }
  const title = localizedField(post, "title", locale)
  // Prefer the hand-written SEO title: article titles are often too long for
  // search results once " | FreeGo Tours" is appended.
  const seoTitle = localizedField(post, "seoTitle", locale) || title
  const description =
    localizedField(post, "seoDescription", locale) ||
    localizedField(post, "excerpt", locale) ||
    undefined
  const imageUrl = post.coverImage ? urlForOg(post.coverImage) : undefined
  const metadata = pageMetadata({
    locale,
    path: `/blog/${slug}`,
    title: seoTitle,
    description,
    image: imageUrl,
  })
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      ...(post.publishedAt ? { publishedTime: post.publishedAt } : {}),
      authors: [post.author || "FreeGo Team"],
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale: routeLocale, slug } = await params
  setRequestLocale(routeLocale)
  const locale = await getLocale()
  const t = await getTranslations("blog")
  const tCommon = await getTranslations("common")

  const [post, destinations, siteSettings] = await Promise.all([
    getPostBySlug(slug),
    getDestinations().catch(() => []),
    getSiteSettings().catch(() => null),
  ])

  if (!post) {
    notFound()
  }

  const title = localizedField(post, "title", locale)
  const author = post.author || "FreeGo Team"
  const date = formatDate(post.publishedAt, locale)
  const bodyBlocks = localizedBlockField(post, "body", locale)
  const coverUrl = post.coverImage ? urlFor(post.coverImage).url() : null

  // Related articles (other posts, excluding current)
  const related = (await getPosts().catch(() => []))
    .filter((p) => p._id !== post._id)
    .slice(0, 3)

  // Same shape and markup as the package pages, so an article that answers
  // questions gets the FAQ section and FAQPage data too.
  const faqs = localizedArray<typeof post, FaqItem>(post, "faqs", locale).filter(
    (f) => f.question?.trim() && f.answer?.trim(),
  )
  const faqJsonLd = faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }
    : null

  const destinationSlug = post.relatedDestination?.slug?.current
  const tours = destinationSlug
    ? (await getPackagesByDestination(destinationSlug).catch(() => [])).slice(0, 4)
    : []

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://freegotours.com"
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    ...(localizedField(post, "excerpt", locale) ? { description: localizedField(post, "excerpt", locale) } : {}),
    ...(coverUrl ? { image: coverUrl } : {}),
    author: { "@type": "Organization", name: author, url: siteUrl },
    publisher: { "@id": `${siteUrl}/#organization` },
    ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
    ...(post._updatedAt ? { dateModified: post._updatedAt } : {}),
    mainEntityOfPage: `${siteUrl}/${locale}/blog/${post.slug.current}`,
  }

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            breadcrumbJsonLd(locale, [
              { name: tCommon("home"), path: "/" },
              { name: t("heading"), path: "/blog" },
              { name: title, path: `/blog/${slug}` },
            ]),
          ),
        }}
      />
      <Navbar />

      {/* Cover hero */}
      <section className="relative w-full h-[45vh] min-h-[340px] md:h-[56vh] overflow-hidden">
        {coverUrl ? (
          <Image
            src={coverUrl}
            alt={title}
            fill
            fetchPriority="high" loading="eager"
            className="object-cover"
            sizes="100vw"
          />
        ) : (
          <Image
            src="/hero7.jpg"
            alt={title}
            fill
            fetchPriority="high" loading="eager"
            className="object-cover"
            sizes="100vw"
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/45 to-black/30" />
        <div className="absolute inset-0 flex items-end">
          <div className="w-full max-w-3xl mx-auto px-4 md:px-8 pb-10 md:pb-14">
            <div className="flex items-center gap-2 text-sm text-white/70 mb-4 flex-wrap">
              <Link href="/" className="hover:text-white transition-colors">
                {tCommon("home")}
              </Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-white transition-colors">
                {t("heading")}
              </Link>
              <span>/</span>
              <span className="text-white line-clamp-1">{title}</span>
            </div>
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full bg-white/20 backdrop-blur-md border border-white/10 text-white text-[11px] font-medium px-2.5 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <h1 className="font-display text-white text-3xl md:text-4xl lg:text-5xl drop-shadow-2xl">
              {title}
            </h1>
            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-white/80 text-sm">
              <span>
                {t("by")} {author}
                {date ? ` · ${date}` : ""}
              </span>
              <ViewCounter type="post" id={post._id} className="text-white/80" />
            </p>
          </div>
        </div>
      </section>

      <div className="flex-1 relative bg-background">
        <DeferredBg src="/pattern-bg2.webp" />
        <main className="relative z-10 max-w-3xl mx-auto w-full px-4 md:px-8 py-12 md:py-16">
          {bodyBlocks && bodyBlocks.length > 0 ? (
            <article className="prose prose-neutral max-w-none prose-headings:font-display prose-headings:text-card-foreground prose-a:text-brand-green">
              <PortableText value={bodyBlocks} />
            </article>
          ) : (
            <p className="text-muted-foreground">
              {localizedField(post, "excerpt", locale)}
            </p>
          )}

          {/* FAQ — must stay visible, the FAQPage data above describes it */}
          {faqs.length > 0 && (
            <section id="faq" className="scroll-mt-28 mt-12">
              <h2 className="font-display text-2xl mb-4">{t("faqTitle")}</h2>
              <FaqAccordion items={faqs} />
            </section>
          )}

          {/* Related destination CTA */}
          {post.relatedDestination?.slug?.current && (
            <div className="mt-10 rounded-xl border border-border bg-accent/40 p-5 flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                <SewingPinFilledIcon className="w-5 h-5 text-brand-green shrink-0" />
                <p className="text-sm">
                  {localizedField(post.relatedDestination, "title", locale)}
                </p>
              </div>
              <Link
                href={destinationHref(post.relatedDestination.slug.current)}
                className="rounded-md bg-brand-orange-solid text-white text-sm font-medium px-4 py-2 hover:bg-brand-orange-solid/90 transition-colors"
              >
                {tCommon("viewDetails")}
              </Link>
            </div>
          )}

          {/* Tours in the article's destination */}
          {tours.length > 0 && (
            <section className="mt-10">
              <h2 className="font-display text-2xl mb-4">{t("relatedTours")}</h2>
              <ul className="space-y-2">
                {tours.map((tour) => (
                  <li key={tour._id}>
                    <Link href={`/packages/${tour.slug.current}`} className="text-brand-green underline underline-offset-2">
                      {localizedField(tour, "title", locale)}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Back to blog */}
          <div className="mt-10">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeftIcon className="w-4 h-4 rtl:rotate-180" />
              {t("backToBlog")}
            </Link>
          </div>

          {/* Related articles */}
          {related.length > 0 && (
            <section className="mt-16">
              <h2 className="font-display text-2xl mb-6">
                {t("relatedArticles")}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {related.map((rp) => {
                  const rTitle = localizedField(rp, "title", locale)
                  const rImage = rp.coverImage
                    ? urlFor(rp.coverImage).url()
                    : "/insider3.png"
                  return (
                    <Link
                      key={rp._id}
                      href={`/blog/${rp.slug.current}`}
                      className="group flex flex-col bg-card border border-[var(--brand-peach)]/50 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                          src={rImage}
                          alt={rTitle}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-card-title text-base text-card-foreground leading-snug line-clamp-2">
                          {rTitle}
                        </h3>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </section>
          )}
        </main>
      </div>

      <Footer
        destinations={destinations}
        siteSettings={siteSettings}
        locale={locale}
      />
    </div>
  )
}
