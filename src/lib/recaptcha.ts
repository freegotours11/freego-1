import "server-only"

/** Google's public test keys: always pass, and show a "for testing only" notice. */
export const RECAPTCHA_TEST_SECRET = "6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe"

export type RecaptchaResult = "ok" | "failed" | "unavailable" | "not-configured"

/**
 * Verifies a reCAPTCHA v2 checkbox token.
 * - "failed": Google answered and rejected the token (block the request).
 * - "unavailable": Google could not be reached in time (caller decides; the booking route lets it through, marked).
 * - "not-configured": production without RECAPTCHA_SECRET_KEY (caller must block).
 * Preview and local builds fall back to Google's test secret so the form can be tried before real keys exist.
 */
export async function verifyRecaptcha(token: string, ip: string): Promise<RecaptchaResult> {
  const configured = process.env.RECAPTCHA_SECRET_KEY
  const secret =
    configured || (process.env.VERCEL_ENV === "production" ? "" : RECAPTCHA_TEST_SECRET)
  if (!secret) return "not-configured"

  try {
    const body = new URLSearchParams({ secret, response: token })
    if (ip && ip !== "unknown") body.set("remoteip", ip)
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(3000),
      cache: "no-store",
    })
    if (!res.ok) return "unavailable"
    const data = (await res.json()) as { success?: boolean }
    return data.success === true ? "ok" : "failed"
  } catch {
    return "unavailable"
  }
}
