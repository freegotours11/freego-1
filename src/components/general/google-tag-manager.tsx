import { GoogleTagManager as GTM } from "@next/third-parties/google"

export default function GoogleTagManager() {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "GTM-M6L357FG"

  return <GTM gtmId={gtmId} />
}
