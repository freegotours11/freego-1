import { createHash } from "node:crypto"
import { NextResponse } from "next/server"
import { isbot } from "isbot"
import { z } from "zod"
import { client } from "@/lib/sanity/client"
import { createRateLimiter, getClientIp } from "@/lib/rate-limit"
import { getRedis, seenKey, viewsKey } from "@/lib/views"

const NO_STORE = { "Cache-Control": "no-store" }
const DEDUPE_SECONDS = 24 * 60 * 60

// Backstop only (per instance): a single IP hammering the endpoint.
const isRateLimited = createRateLimiter({ windowMs: 60 * 1000, max: 60 })

const bodySchema = z.object({
  type: z.enum(["package", "post"]),
  id: z.string().regex(/^[A-Za-z0-9._-]{1,128}$/),
})

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: NO_STORE })
}

/**
 * Counts one view per visitor, per page, per 24 hours, and returns the current total.
 * The same call from a repeat visitor, a crawler or a rate-limited client just returns
 * the total without changing it.
 */
export async function POST(request: Request) {
  const redis = getRedis()
  if (!redis) return json({ count: null })

  const parsed = bodySchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return json({ error: "Invalid request." }, 400)
  const { type, id } = parsed.data

  const key = viewsKey(type)
  try {
    const userAgent = request.headers.get("user-agent") ?? ""
    const ip = getClientIp(request)

    if (!userAgent || isbot(userAgent) || isRateLimited(ip)) {
      return json({ count: Number(await redis.hget(key, id)) || 0 })
    }

    // The hash is keyed by document id, so only ids that really exist may create a field.
    // This runs once per document: after the first view the field is there.
    const known = await redis.hexists(key, id)
    if (!known) {
      if (!client) return json({ count: null })
      const exists = await client.fetch<boolean>(
        `count(*[_id == $id && _type == $type]) > 0`,
        { id, type },
      )
      if (!exists) return json({ error: "Not found." }, 404)
    }

    const visitor = createHash("sha256").update(`${ip}|${userAgent}`).digest("hex").slice(0, 32)
    const firstToday = await redis.set(seenKey(type, id, visitor), 1, {
      nx: true,
      ex: DEDUPE_SECONDS,
    })

    const count = firstToday
      ? await redis.hincrby(key, id, 1)
      : Number(await redis.hget(key, id)) || 0
    return json({ count })
  } catch (error) {
    console.error("[views] redis failed", error instanceof Error ? error.message : error)
    return json({ count: null })
  }
}
