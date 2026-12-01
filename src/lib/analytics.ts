export type AnalyticsEventParams = Record<
  string,
  string | number | boolean | undefined
>

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
    gtag?: (
      command: "event",
      eventName: string,
      params?: AnalyticsEventParams,
    ) => void
  }
}

export function trackAnalyticsEvent(
  eventName: string,
  params?: AnalyticsEventParams,
) {
  if (typeof window !== "undefined") {
    window.gtag?.("event", eventName, params)
    // Also expose the event to Google Tag Manager so Meta/TikTok tags can trigger on it.
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({ event: eventName, ...params })
  }
}
