export type AnalyticsEventParams = Record<
  string,
  string | number | boolean | undefined
>

declare global {
  interface Window {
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
  }
}
