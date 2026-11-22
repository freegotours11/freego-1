import { agentTools } from "@/lib/agent/tools"
import { AGENT_VERSION, CORS_HEADERS, MCP_ENDPOINT, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/agent/site"

// MCP Server Card (SEP-1649 / SEP-2127) for agent discovery.
export const dynamic = "force-static"

export function GET() {
  const card = {
    $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
    version: "1.0",
    protocolVersion: "2025-06-18",
    serverInfo: {
      name: "freego-tours",
      title: SITE_NAME,
      version: AGENT_VERSION,
    },
    description: SITE_DESCRIPTION,
    websiteUrl: SITE_URL,
    iconUrl: `${SITE_URL}/logo.png`,
    transport: {
      type: "streamable-http",
      endpoint: MCP_ENDPOINT,
    },
    remotes: [{ type: "streamable-http", url: MCP_ENDPOINT }],
    capabilities: {
      tools: { listChanged: false },
    },
    authentication: { required: false },
    tools: agentTools.map(({ name, title, description, inputSchema }) => ({
      name,
      title,
      description,
      inputSchema,
    })),
  }

  return Response.json(card, {
    headers: { ...CORS_HEADERS, "Cache-Control": "public, max-age=3600" },
  })
}
