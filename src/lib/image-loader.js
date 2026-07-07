/**
 * App-wide custom loader for `next/image` (configured via `images.loaderFile`
 * in next.config.ts).
 *
 * Why: the site is deployed on Vercel, whose built-in image optimizer is
 * metered. Once the quota is exhausted, `/_next/image?url=...` returns HTTP 402
 * (Payment Required) and images stop loading entirely. Most content images
 * already come from Sanity's CDN, which does its own on-the-fly resizing and
 * format negotiation — so routing them through Vercel's optimizer was both
 * redundant and the source of the 402 errors.
 *
 * This loader keeps every image off the Vercel optimizer:
 *  - Sanity CDN images    -> resized/served as AVIF/WebP by Sanity's CDN.
 *  - Unsplash images      -> resized/served by Unsplash's imgix CDN.
 *  - Local /public assets -> served as-is (static files, long-cached).
 *
 * It must stay a pure function (runs on both server and client).
 *
 * @param {{ src: string, width: number, quality?: number }} params
 * @returns {string}
 */
export default function imageLoader({ src, width, quality }) {
  const q = quality ?? 75

  // Local /public assets: serve the static file directly (no optimizer).
  if (src.startsWith("/")) {
    return src
  }

  // Sanity CDN: use Sanity's image pipeline for resizing + format.
  if (src.includes("cdn.sanity.io")) {
    const url = new URL(src)
    url.searchParams.set("w", String(width))
    url.searchParams.set("q", String(q))
    url.searchParams.set("auto", "format")
    url.searchParams.set("fit", "max")
    return url.toString()
  }

  // Unsplash (imgix): supports the same style of query params.
  if (src.includes("images.unsplash.com")) {
    const url = new URL(src)
    url.searchParams.set("w", String(width))
    url.searchParams.set("q", String(q))
    url.searchParams.set("auto", "format")
    url.searchParams.set("fit", "max")
    return url.toString()
  }

  // Anything else: return untouched.
  return src
}
