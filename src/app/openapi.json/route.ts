import { AGENT_VERSION, CORS_HEADERS, SITE_DESCRIPTION, SITE_URL } from "@/lib/agent/site"

// OpenAPI description of the public API, referenced from /.well-known/api-catalog.
export const dynamic = "force-static"

const spec = {
  openapi: "3.1.0",
  info: {
    title: "FreeGo Tours public API",
    version: AGENT_VERSION,
    description: `${SITE_DESCRIPTION} Tour data is also available to AI agents through the MCP server at /api/mcp.`,
    contact: { name: "FreeGo Tours", email: "info@freegotours.com", url: SITE_URL },
  },
  servers: [{ url: SITE_URL }],
  paths: {
    "/api/booking": {
      post: {
        operationId: "requestBooking",
        summary: "Send a trip request",
        description:
          "Sends a trip request to the FreeGo Tours team by email. It is a request, not a confirmed booking: the team replies to confirm availability and price. Rate limited to 5 requests per 10 minutes per IP. Only submit on behalf of a real traveller who asked for it.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "from"],
                anyOf: [{ required: ["email"] }, { required: ["mobile"] }],
                properties: {
                  name: { type: "string", description: "Traveller's full name." },
                  email: { type: "string", format: "email" },
                  nationality: { type: "string" },
                  code: { type: "string", description: "Phone country code, e.g. +44." },
                  mobile: { type: "string", description: "Without an email, include the country code here (+ prefix) or in `code`." },
                  destinations: { type: "string", description: "Destinations or tour name, e.g. 'Aswan, Luxor'." },
                  from: { type: "string", format: "date", description: "Start date (YYYY-MM-DD)." },
                  to: { type: "string", format: "date", description: "End date (YYYY-MM-DD)." },
                  adults: { type: "integer", minimum: 0 },
                  children: { type: "integer", minimum: 0 },
                  infants: { type: "integer", minimum: 0 },
                  requirements: { type: "string", description: "Special requests." },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Request sent",
            content: { "application/json": { schema: { type: "object", properties: { success: { type: "boolean" } } } } },
          },
          "400": { description: "Missing or invalid fields" },
          "429": { description: "Too many requests" },
          "500": { description: "Could not send the request" },
        },
      },
    },
    "/api/mcp": {
      post: {
        operationId: "mcp",
        summary: "Model Context Protocol endpoint (JSON-RPC 2.0, Streamable HTTP)",
        description:
          "Read-only MCP server with tools search_tours, get_tour, list_destinations, list_categories, list_blog_posts and get_contact_info. See /.well-known/mcp/server-card.json.",
        requestBody: { required: true, content: { "application/json": { schema: { type: "object" } } } },
        responses: { "200": { description: "JSON-RPC response" }, "202": { description: "Notification accepted" } },
      },
    },
    "/api/health": {
      get: {
        operationId: "health",
        summary: "Health check",
        responses: {
          "200": {
            description: "Service is up",
            content: { "application/json": { schema: { type: "object", properties: { status: { type: "string" } } } } },
          },
        },
      },
    },
  },
}

export function GET() {
  return Response.json(spec, {
    headers: {
      ...CORS_HEADERS,
      "Content-Type": "application/openapi+json",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
