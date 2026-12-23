import { GoogleAnalytics as GA } from "@next/third-parties/google"

const DEFAULT_GA_ID = "G-MG54Q20BHP"

export default function GoogleAnalytics() {
  if (process.env.VERCEL_ENV !== "production") return null
  const gaId = process.env.NEXT_PUBLIC_GA_ID ?? DEFAULT_GA_ID

  return <GA gaId={gaId} />
}
