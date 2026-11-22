import { SITE_URL } from "@/lib/agent/site"

// Served as a route handler (instead of app/robots.ts) because Next's
// MetadataRoute.Robots type can't express Content-Signal directives.

// AI crawlers we explicitly welcome. They get the same access as everyone
// else; listing them makes the policy explicit for agent-readiness scanners.
const AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "meta-externalagent",
  "Amazonbot",
  "CCBot",
  "DuckAssistBot",
  "MistralAI-User",
  "cohere-ai",
  "Bytespider",
  "YouBot",
]

// https://contentsignals.org — search: show in search results,
// ai-input: may be used to answer questions in AI assistants (RAG/grounding),
// ai-train: may be used to train models.
const CONTENT_SIGNAL = "search=yes, ai-input=yes, ai-train=no"

const DISALLOW = ["/studio", "/api/"]

export const dynamic = "force-static"

export function GET() {
  const lines: string[] = [
    "# FreeGo Tours — https://freegotours.com",
    "# Agent resources: /llms.txt, /.well-known/ai-catalog.json, /.well-known/mcp/server-card.json",
    "",
    "User-Agent: *",
    `Content-Signal: ${CONTENT_SIGNAL}`,
    "Allow: /",
    // The MCP server lives under /api but is meant for agents.
    "Allow: /api/mcp",
    ...DISALLOW.map((path) => `Disallow: ${path}`),
    "",
  ]

  for (const bot of AI_BOTS) {
    lines.push(
      `User-Agent: ${bot}`,
      `Content-Signal: ${CONTENT_SIGNAL}`,
      "Allow: /",
      "Allow: /api/mcp",
      ...DISALLOW.map((path) => `Disallow: ${path}`),
      "",
    )
  }

  lines.push(`Sitemap: ${SITE_URL}/sitemap.xml`, "")

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  })
}
