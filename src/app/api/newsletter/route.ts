import { NextResponse } from "next/server"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 5
const hits = new Map<string, { count: number; resetAt: number }>()

function limited(ip: string) {
  const now = Date.now()
  const cur = hits.get(ip)
  if (cur && cur.resetAt > now) {
    cur.count += 1
    return cur.count > MAX_REQUESTS
  }
  if (hits.size > 5000) hits.clear()
  hits.set(ip, { count: 1, resetAt: now + WINDOW_MS })
  return false
}

/**
 * Adds an email to a Brevo list. Needs BREVO_API_KEY and BREVO_LIST_ID in the
 * environment; without them the endpoint answers 503 and nothing is stored.
 */
export async function POST(request: Request) {
  const ip = (request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown").slice(0, 128)
  if (limited(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 })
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
