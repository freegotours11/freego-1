import { NextResponse } from "next/server"
import { createRateLimiter, getClientIp } from "@/lib/rate-limit"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 5
const limited = createRateLimiter({ windowMs: WINDOW_MS, max: MAX_REQUESTS })

/**
 * Adds an email to a Brevo list. Needs BREVO_API_KEY and BREVO_LIST_ID in the
 * environment; without them the endpoint answers 503 and nothing is stored.
 */
export async function POST(request: Request) {
  if (limited(getClientIp(request))) {
    return NextResponse.json(
      { error: "Too many requests" },
      { status: 429, headers: { "Retry-After": String(WINDOW_MS / 1000) } },
    )
  }

  let email = ""
  try {
    const body = await request.json()
    email = String(body?.email ?? "").trim().slice(0, 254)
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 })
  }

  const apiKey = process.env.BREVO_API_KEY
  const listId = Number(process.env.BREVO_LIST_ID)
  if (!apiKey || !listId) {
    return NextResponse.json({ error: "Newsletter is not configured" }, { status: 503 })
  }

  const res = await fetch("https://api.brevo.com/v3/contacts", {
    method: "POST",
    headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({ email, listIds: [listId], updateEnabled: true }),
  }).catch(() => null)

  if (!res || !res.ok) {
    return NextResponse.json({ error: "Subscription failed" }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
