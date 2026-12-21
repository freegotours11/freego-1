import "server-only"
import { Redis } from "@upstash/redis"

export type ViewType = "package" | "post"

let redis: Redis | null | undefined

/**
 * Upstash Redis from the Vercel Marketplace sets KV_REST_API_URL / KV_REST_API_TOKEN
 * (and the UPSTASH_REDIS_REST_* aliases). Returns null when neither is configured,
 * so the pages keep working and simply show no counter.
 */
export function getRedis(): Redis | null {
  if (redis !== undefined) return redis
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN
  redis = url && token ? new Redis({ url, token }) : null
  return redis
}

/** Preview and production use separate keys so test traffic never touches live counts. */
const envPrefix = process.env.VERCEL_ENV === "production" ? "prod" : "dev"

export const viewsKey = (type: ViewType) => `views:${envPrefix}:${type}`
export const seenKey = (type: ViewType, id: string, visitorHash: string) =>
  `seen:${envPrefix}:${type}:${id}:${visitorHash}`
