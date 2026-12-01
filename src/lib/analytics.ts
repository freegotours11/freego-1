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
    if (window.gtag) {
      // GTM already treats this gtag("event") push as a custom event, so Meta/TikTok
      // tags can trigger on it. A second explicit push would fire them twice.
      window.gtag("event", eventName, params)
      return
    }
    // Fallback when gtag is not loaded yet: push the event object for GTM directly.
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({ event: eventName, ...params })
  }
}
