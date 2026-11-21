import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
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
