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

/** Google Consent Mode v2 update; GTM tags gated on these signals react to it. */
export function updateConsent(granted: boolean) {
  if (typeof window === "undefined") return
  const state = granted ? "granted" : "denied"
  window.dataLayer = window.dataLayer || []
  // GTM only recognises the Arguments-object form of a gtag() call.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  function gtag(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments as unknown as Record<string, unknown>)
  }
  gtag("consent", "update", {
    analytics_storage: state,
    ad_storage: state,
    ad_user_data: state,
    ad_personalization: state,
  })
}
