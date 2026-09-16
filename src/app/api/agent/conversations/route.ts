import { NextRequest, NextResponse } from "next/server"
import { getSupabaseAdmin } from "@/lib/supabase"

export const runtime = "nodejs"

// GET /api/agent/conversations
// Requires Authorization: Bearer <AGENT_ADMIN_TOKEN>
// Query params:
//   limit  - number of conversations to return (default 20, max 100)
//   offset - pagination offset

export async function GET(request: NextRequest) {
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "")
  const expected = process.env.AGENT_ADMIN_TOKEN

  if (!expected) {
    return NextResponse.json(
      { error: "Admin endpoint is not configured (AGENT_ADMIN_TOKEN missing)" },
      { status: 503 }
    )
  }
  if (token !== expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const supabase = getSupabaseAdmin()
  if (!supabase) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 })
  }

  const { searchParams } = new URL(request.url)
  const limit = Math.min(
    parseInt(searchParams.get("limit") ?? "20", 10) || 20,
    100
  )
  const offset = parseInt(searchParams.get("offset") ?? "0", 10) || 0

  const { data, count, error } = await supabase
    .from("agent_conversations")
    .select("*", { count: "exact" })
    .order("updated_at", { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    return NextResponse.json(
      { error: "Failed to fetch conversations", detail: error.message },
      { status: 500 }
    )
  }

  return NextResponse.json({
    total: count ?? 0,
    limit,
    offset,
    conversations: data ?? [],
  })
}
