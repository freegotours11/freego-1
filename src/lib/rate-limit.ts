/** Fixed-window in-memory limiter. Per function instance only: a backstop behind the Vercel Firewall rule. */
export function createRateLimiter({
  windowMs,
  max,
  maxEntries = 5000,
}: {
  windowMs: number
  max: number
  maxEntries?: number
}) {
  const hits = new Map<string, { count: number; resetAt: number }>()
  return (key: string, now = Date.now()): boolean => {
    const current = hits.get(key)
    if (current && current.resetAt > now) {
      current.count += 1
      return current.count > max
    }
    if (current) hits.delete(key)
    if (hits.size >= maxEntries) {
      for (const [k, e] of hits) if (e.resetAt <= now) hits.delete(k)
      // Still full: evict the oldest key instead of blocking or resetting everyone.
      const oldest = hits.keys().next().value
      if (hits.size >= maxEntries && oldest !== undefined) hits.delete(oldest)
    }
    hits.set(key, { count: 1, resetAt: now + windowMs })
    return false
  }
}

/** On Vercel both headers are set by the platform. */
export function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
  return (request.headers.get("x-real-ip") || forwarded || "unknown").slice(0, 128)
}
