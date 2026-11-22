import { CORS_HEADERS, HEALTH_URL, LLMS_TXT_URL, MCP_ENDPOINT, OPENAPI_URL, SERVER_CARD_URL, SITE_URL } from "@/lib/agent/site"

// API Catalog (RFC 9727) — a linkset (RFC 9264) listing the site's APIs.
export const dynamic = "force-static"

const linkset = {
  linkset: [
    {
      anchor: `${SITE_URL}/api`,
      "service-desc": [{ href: OPENAPI_URL, type: "application/openapi+json" }],
      "service-doc": [{ href: LLMS_TXT_URL, type: "text/markdown" }],
      status: [{ href: HEALTH_URL, type: "application/json" }],
    },
    {
      anchor: MCP_ENDPOINT,
      "service-desc": [{ href: SERVER_CARD_URL, type: "application/json" }],
      "service-doc": [{ href: LLMS_TXT_URL, type: "text/markdown" }],
      status: [{ href: HEALTH_URL, type: "application/json" }],
    },
  ],
}

function respond(body: string | null) {
  return new Response(body, {
    headers: {
      ...CORS_HEADERS,
      "Content-Type": 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"',
      Link: `<${SITE_URL}/.well-known/api-catalog>; rel="api-catalog"`,
      "Cache-Control": "public, max-age=3600",
    },
  })
}

export function GET() {
  return respond(JSON.stringify(linkset))
}

export function HEAD() {
  return respond(null)
}
