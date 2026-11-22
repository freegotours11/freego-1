import { NextResponse, type NextRequest } from "next/server"
import createMiddleware from "next-intl/middleware"
import { routing } from "./i18n/routing"
import { MARKDOWN_INTERNAL_HEADER } from "./lib/agent/site"

const intlMiddleware = createMiddleware(routing)

/**
 * True when the client explicitly prefers Markdown over HTML
 * (e.g. `Accept: text/markdown` from an AI agent). Browsers send
 * `text/html` first, so they keep getting HTML.
 */
function prefersMarkdown(accept: string | null) {
  if (!accept) return false
  let markdownQ = -1
  let htmlQ = -1
  for (const part of accept.split(",")) {
    const [type, ...params] = part.trim().toLowerCase().split(";")
    const qParam = params.find((p) => p.trim().startsWith("q="))
    const q = qParam ? Number(qParam.trim().slice(2)) || 0 : 1
    if (type === "text/markdown" || type === "text/x-markdown") markdownQ = Math.max(markdownQ, q)
    if (type === "text/html") htmlQ = Math.max(htmlQ, q)
  }
  return markdownQ > 0 && markdownQ >= htmlQ
}

export default function proxy(request: NextRequest) {
  if (
    (request.method === "GET" || request.method === "HEAD") &&
    !request.headers.get(MARKDOWN_INTERNAL_HEADER) &&
    prefersMarkdown(request.headers.get("accept"))
  ) {
    const url = request.nextUrl.clone()
    url.pathname = "/api/markdown"
    url.search = `?path=${encodeURIComponent(request.nextUrl.pathname + request.nextUrl.search)}`
    return NextResponse.rewrite(url)
  }

  const response = intlMiddleware(request)
  // HTML and Markdown are served from the same URL, so caches must key on Accept.
  response.headers.append("Vary", "Accept")
  return response
}

export const config = {
  matcher: ["/((?!api|studio|_next|_vercel|.*\\..*).*)"],
}
