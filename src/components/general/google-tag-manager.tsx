import { GoogleTagManager as GTM } from "@next/third-parties/google"

export default function GoogleTagManager() {
  // Only the live site is tracked: preview deployments (*.vercel.app) and local dev
  // were filling GA4 and Clarity (loaded through GTM) with our own test visits.
  if (process.env.VERCEL_ENV !== "production") return null

  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "GTM-M6L357FG"

  return <GTM gtmId={gtmId} />
}
