import { agentTools, findAgentTool } from "@/lib/agent/tools"
import { createRateLimiter, getClientIp } from "@/lib/rate-limit"
import { AGENT_VERSION, SITE_DESCRIPTION, SITE_NAME } from "@/lib/agent/site"

// Minimal stateless MCP server over Streamable HTTP (JSON responses only).
// Spec: https://modelcontextprotocol.io/specification/2025-06-18/basic/transports
// Exposes the read-only tools in src/lib/agent/tools.ts. No auth: all data is public.

export const dynamic = "force-dynamic"

const SUPPORTED_PROTOCOL_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"]
const LATEST_PROTOCOL_VERSION = SUPPORTED_PROTOCOL_VERSIONS[0]

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version",
  "Access-Control-Expose-Headers": "Mcp-Session-Id, Mcp-Protocol-Version",
}

type JsonRpcId = string | number | null
interface JsonRpcRequest {
  jsonrpc: "2.0"
  id?: JsonRpcId
  method: string
  params?: Record<string, unknown>
}

function result(id: JsonRpcId, value: unknown) {
  return { jsonrpc: "2.0", id, result: value }
}

function error(id: JsonRpcId, code: number, message: string) {
  return { jsonrpc: "2.0", id, error: { code, message } }
}

async function handle(message: JsonRpcRequest) {
  const id = message.id ?? null
  // Notifications (no id) get no response.
  const isNotification = message.id === undefined

  if (message?.jsonrpc !== "2.0" || typeof message.method !== "string") {
    return error(id, -32600, "Invalid Request")
  }

  switch (message.method) {
    case "initialize": {
      const requested = String(message.params?.protocolVersion ?? "")
      return result(id, {
        protocolVersion: SUPPORTED_PROTOCOL_VERSIONS.includes(requested) ? requested : LATEST_PROTOCOL_VERSION,
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "freego-tours", title: SITE_NAME, version: AGENT_VERSION },
        instructions: `${SITE_DESCRIPTION} Use search_tours to find trips, get_tour for itinerary and prices, and get_contact_info for how to book.`,
      })
    }
    case "ping":
      return result(id, {})
    case "tools/list":
      return result(id, {
        tools: agentTools.map(({ name, title, description, inputSchema }) => ({
          name,
          title,
          description,
          inputSchema,
          annotations: { readOnlyHint: true, openWorldHint: false },
        })),
      })
    case "tools/call": {
      const name = String(message.params?.name ?? "")
      const tool = findAgentTool(name)
      if (!tool) return error(id, -32602, `Unknown tool: ${name}`)
      const args = (message.params?.arguments ?? {}) as Record<string, unknown>
      try {
        const data = await tool.run(args)
        return result(id, {
          content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
          structuredContent: Array.isArray(data) ? { items: data } : data,
          isError: false,
        })
      } catch (err) {
        return result(id, {
          content: [{ type: "text", text: err instanceof Error ? err.message : "Tool failed" }],
          isError: true,
        })
      }
    }
    case "resources/list":
      return result(id, { resources: [] })
    case "prompts/list":
      return result(id, { prompts: [] })
    default:
      if (isNotification) return null
      return error(id, -32601, `Method not found: ${message.method}`)
  }
}

const MAX_BODY_CHARS = 64 * 1024
const MAX_BATCH = 10
const isRateLimited = createRateLimiter({ windowMs: 60_000, max: 60 })

export async function POST(request: Request) {
  if (isRateLimited(getClientIp(request))) {
    return Response.json(error(null, -32000, "Too many requests"), {
      status: 429,
      headers: { ...CORS, "Retry-After": "60" },
    })
  }
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_CHARS) {
    return Response.json(error(null, -32600, "Request too large"), { status: 413, headers: CORS })
  }
  const raw = await request.text().catch(() => "")
  if (raw.length > MAX_BODY_CHARS) {
    return Response.json(error(null, -32600, "Request too large"), { status: 413, headers: CORS })
  }
  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return Response.json(error(null, -32700, "Parse error"), { status: 400, headers: CORS })
  }
  if (Array.isArray(body) && (body.length === 0 || body.length > MAX_BATCH)) {
    return Response.json(error(null, -32600, `Batch must hold 1-${MAX_BATCH} messages`), {
      status: 400,
      headers: CORS,
    })
  }

  const messages: unknown[] = Array.isArray(body) ? body : [body]
  const responses = []
  for (const message of messages) {
    if (typeof message !== "object" || message === null || Array.isArray(message)) {
      responses.push(error(null, -32600, "Invalid Request"))
      continue
    }
    const msg = message as JsonRpcRequest
    const response = await handle(msg)
    // Responses to notifications are dropped.
    if (response && msg.id !== undefined) responses.push(response)
  }

  if (responses.length === 0) {
    return new Response(null, { status: 202, headers: CORS })
  }

  return Response.json(Array.isArray(body) ? responses : responses[0], {
    headers: { ...CORS, "Mcp-Protocol-Version": LATEST_PROTOCOL_VERSION },
  })
}

// Stateless server: no server-initiated SSE stream.
export function GET() {
  return new Response("This MCP endpoint accepts JSON-RPC over POST. See /.well-known/mcp/server-card.json", {
    status: 405,
    headers: { ...CORS, Allow: "POST, OPTIONS" },
  })
}

export function DELETE() {
  return new Response(null, { status: 405, headers: { ...CORS, Allow: "POST, OPTIONS" } })
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS })
}
