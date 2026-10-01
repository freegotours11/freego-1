import { NextResponse } from "next/server"
import { z } from "zod"
import { writeClient } from "@/lib/sanity/write-client"

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX_REQUESTS = 3
const MAX_RATE_LIMIT_ENTRIES = 5000
const submissionCounts = new Map<string, { count: number; resetAt: number }>()

const submissionSchema = z.object({
  name: z.string().trim().min(2).max(80),
  content: z.string().trim().min(10).max(1200),
  rating: z.number().int().min(1).max(5),
  website: z.string().max(200).optional(),
})

function isRateLimited(clientIp: string, now = Date.now()) {
  const current = submissionCounts.get(clientIp)
  if (current && current.resetAt > now) {
    if (current.count >= RATE_LIMIT_MAX_REQUESTS) return true
    current.count += 1
    return false
  }

  if (submissionCounts.size >= MAX_RATE_LIMIT_ENTRIES) {
    for (const [ip, entry] of submissionCounts) {
      if (entry.resetAt <= now) submissionCounts.delete(ip)
    }
    if (submissionCounts.size >= MAX_RATE_LIMIT_ENTRIES) return true
  }

  submissionCounts.set(clientIp, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
  return false
}

export async function POST(request: Request) {
  if (!writeClient) {
    return NextResponse.json(
      { error: "Review submissions are temporarily unavailable." },
      { status: 503 },
    )
  }

  const forwardedIp = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
  const clientIp = (request.headers.get("x-real-ip") || forwardedIp || "unknown").slice(0, 128)
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again later." },
      { status: 429, headers: { "Retry-After": String(RATE_LIMIT_WINDOW_MS / 1000) } },
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }

  const parsed = submissionSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Check the review details and try again." }, { status: 400 })
  }

  if (parsed.data.website) {
    return NextResponse.json({ success: true }, { status: 201 })
  }

  try {
    await writeClient.create({
      _type: "reviewSubmission",
      name: parsed.data.name,
      content: parsed.data.content,
      rating: parsed.data.rating,
      status: "pending",
      submittedAt: new Date().toISOString(),
    })

    return NextResponse.json({ success: true }, { status: 201 })
  } catch (error) {
    console.error("Failed to save review submission:", error)
    return NextResponse.json(
      { error: "Could not submit the review. Please try again later." },
      { status: 500 },
    )
  }
}
