import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  poweredByHeader: false,
  async redirects() {
    // Old package URLs contained dots, which the locale proxy skips.
    const dottedSlugs = [
      ["the.conscious.nile", "the-conscious-nile"],
      ["the.conscious.nile.2", "the-conscious-nile-2"],
    ]

    // Google still has the pre-locale URLs indexed (e.g. /packages/le-fayan-nile-cruise).
    // The locale middleware answers those with a temporary 307; a permanent 308 passes
    // their ranking to the /en pages sooner. Those pages were English-only.
    const legacySections = ["packages", "destinations", "categories", "blog"]
    const legacyPages = ["experiences", "plan-your-trip", "reviews", "contact"]

    // "Nile Cruises" was both a destination and a category, and both pages
    // listed the same ships. The category page is the commercial target, so the
    // destination page hands its ranking over. These come first: the generic
    // /destinations/:slug rule below would otherwise answer with a hop to /en.
    const supersededDestinations: [string, string][] = [["nile-cruises", "nile-cruises"]]

    // The "times by city" eclipse article was merged into the FAQ article, since
    // both competed for "solar eclipse in egypt". The FAQ article now carries the
    // per-city times, so the old URL hands its ranking over.
    const supersededPosts: [string, string][] = [
      ["solar-eclipse-egypt-2027-times-by-city", "2027-solar-eclipse-egypt-faq"],
    ]

    // Short links for social bios. Temporary redirects so the campaign tags can change later.
    const bioLinks = [
      ["ig", "instagram", "bio", "profile"],
      ["fb", "facebook", "social", "profile"],
      ["tt", "tiktok", "bio", "profile"],
      ["ta", "tripadvisor", "referral", "listing"],
    ]

    // One link for every bio: the in-app browser (or referrer) tells the platform apart.
    // Order matters; the last rule catches visitors that can't be identified.
    const goTarget = (source: string, medium: string) =>
      `/en/links?utm_source=${source}&utm_medium=${medium}&utm_campaign=profile`
    const goRules = [
      ["user-agent", ".*Instagram.*", "instagram", "bio"],
      ["user-agent", ".*(FBAN|FBAV|FB_IAB).*", "facebook", "social"],
      ["user-agent", ".*(musical_ly|BytedanceWebview|TikTok).*", "tiktok", "bio"],
      ["referer", ".*instagram\\.com.*", "instagram", "bio"],
      ["referer", ".*facebook\\.com.*", "facebook", "social"],
      ["referer", ".*tiktok\\.com.*", "tiktok", "bio"],
      ["referer", ".*tripadvisor\\..*", "tripadvisor", "referral"],
    ]

    return [
      ...goRules.map(([key, value, source, medium]) => ({
        source: "/go",
        has: [{ type: "header" as const, key, value }],
        destination: goTarget(source, medium),
        permanent: false,
      })),
      { source: "/go", destination: goTarget("social", "bio"), permanent: false },
      ...bioLinks.map(([path, source, medium, campaign]) => ({
        source: `/${path}`,
        destination: `/en?utm_source=${source}&utm_medium=${medium}&utm_campaign=${campaign}`,
        permanent: false,
      })),
      ...supersededPosts.flatMap(([from, to]) => [
        {
          source: `/:locale(en|ar|es|fr|de)/blog/${from}`,
          destination: `/:locale/blog/${to}`,
          permanent: true,
        },
        {
          source: `/blog/${from}`,
          destination: `/en/blog/${to}`,
          permanent: true,
        },
      ]),
      ...supersededDestinations.flatMap(([from, to]) => [
        {
          source: `/:locale(en|ar|es|fr|de)/destinations/${from}`,
          destination: `/:locale/categories/${to}`,
          permanent: true,
        },
        {
          source: `/destinations/${from}`,
          destination: `/en/categories/${to}`,
          permanent: true,
        },
      ]),
      ...dottedSlugs.map(([from, to]) => ({
        source: `/:locale(en|ar|es|fr|de)/packages/${from}`,
        destination: `/:locale/packages/${to}`,
        permanent: true,
      })),
      ...dottedSlugs.map(([from, to]) => ({
        source: `/packages/${from}`,
        destination: `/en/packages/${to}`,
        permanent: true,
      })),
      ...legacySections.map((section) => ({
        source: `/${section}/:slug`,
        destination: `/en/${section}/:slug`,
        permanent: true,
      })),
      // Abu Simbel trip URLs from the previous site still get visits and returned 404.
      {
        source: "/trips/abu-simble-tour-free-go-tours-:id",
        destination: "/en/packages/abu-simbel-shared-tour",
        permanent: true,
      },
      {
        source: "/:locale(en|ar|es|fr|de)/trips/abu-simble-tour-free-go-tours-:id",
        destination: "/:locale/packages/abu-simbel-shared-tour",
        permanent: true,
      },
      ...[...legacyPages, "blog", "destinations"].map((page) => ({
        source: `/${page}`,
        destination: `/en/${page}`,
        permanent: true,
      })),
    ]
  },
  async headers() {
    const securityHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
      { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'self'; upgrade-insecure-requests" },
    ]
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // Agent discovery documents are public and meant to be fetched cross-origin.
        source: "/.well-known/:path*",
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
      },
    ]
  },
  experimental: {
    optimizePackageImports: [
      'lucide-react',
      '@tabler/icons-react',
      'framer-motion',
      'motion',
      'embla-carousel-react',
      '@radix-ui/react-icons',
    ],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Offload optimization to the source CDNs (Sanity / Unsplash) instead of
    // Vercel's metered optimizer, which was returning HTTP 402 once its quota
    // was exhausted. See src/lib/image-loader.ts.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.js",
    minimumCacheTTL: 31536000,
    // Fewer candidate widths keeps every <img srcset> short (the homepage HTML was
    // carrying ~70KB of srcset text). Must stay below the smallest deviceSize.
    deviceSizes: [640, 1080, 1920],
    imageSizes: [128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
