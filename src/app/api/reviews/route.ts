import { NextResponse } from "next/server"
import { z } from "zod"
import { createRateLimiter, getClientIp } from "@/lib/rate-limit"
import { writeClient } from "@/lib/sanity/write-client"

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX_REQUESTS = 3
const isRateLimited = createRateLimiter({ windowMs: RATE_LIMIT_WINDOW_MS, max: RATE_LIMIT_MAX_REQUESTS })

const submissionSchema = z.object({
  name: z.string().trim().min(2).max(80),
  content: z.string().trim().min(10).max(1200),
  rating: z.number().int().min(1).max(5),
  website: z.string().max(200).optional(),
})

export async function POST(request: Request) {
  if (!writeClient) {
    return NextResponse.json(
      { error: "Review submissions are temporarily unavailable." },
      { status: 503 },
    )
  }

  if (isRateLimited(getClientIp(request))) {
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
