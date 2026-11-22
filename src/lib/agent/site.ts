// Shared constants for the agent-facing endpoints (robots.txt, llms.txt,
// /.well-known/*, MCP server, OpenAPI). Keep them in one place so every
// discovery document points at the same URLs.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://freegotours.com").replace(
  /\/+$/,
  "",
)

export const SITE_NAME = "FreeGo Tours"
export const SITE_DESCRIPTION =
  "FreeGo Tours is an Egyptian travel agency offering curated tours, Nile cruises and trips in Aswan, Luxor, Cairo, Alexandria, the Red Sea and Marsa Alam."

export const SITE_DOMAIN = new URL(SITE_URL).hostname

export const MCP_ENDPOINT = `${SITE_URL}/api/mcp`
export const OPENAPI_URL = `${SITE_URL}/openapi.json`
export const HEALTH_URL = `${SITE_URL}/api/health`
export const LLMS_TXT_URL = `${SITE_URL}/llms.txt`
export const SKILLS_INDEX_URL = `${SITE_URL}/.well-known/agent-skills/index.json`
export const SERVER_CARD_URL = `${SITE_URL}/.well-known/mcp/server-card.json`

export const AGENT_VERSION = "1.0.0"

/** Header the markdown renderer sends when it fetches a page's HTML, so the proxy doesn't loop. */
export const MARKDOWN_INTERNAL_HEADER = "x-freego-markdown-render"

export const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept",
} as const
