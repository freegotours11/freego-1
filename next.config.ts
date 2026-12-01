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

    return [
      ...dottedSlugs.map(([from, to]) => ({
        source: `/:locale(en|ar)/packages/${from}`,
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
        // Public pages render per request (locale comes from headers), so let the
        // Vercel edge cache serve them for 5 min and refresh in the background.
        // Content edits in Sanity show up within that window. Responses already
        // vary on Accept (see proxy.ts), so HTML and Markdown never mix.
        source: "/:locale(en|ar)/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, s-maxage=300, stale-while-revalidate=86400",
          },
        ],
      },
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
