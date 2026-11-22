export const dynamic = "force-dynamic"

// Lightweight health endpoint referenced by /.well-known/api-catalog (rel="status").
export function GET() {
  return Response.json(
    { status: "ok", service: "freegotours.com", time: new Date().toISOString() },
    {
      headers: {
        "Cache-Control": "no-store",
        "Access-Control-Allow-Origin": "*",
      },
    },
  )
}
