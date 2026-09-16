import { createClient, type SupabaseClient } from "@supabase/supabase-js"

// Server-only Supabase client using the service_role key.
// NEVER import this from client-side code - service_role bypasses RLS.

let cached: SupabaseClient | null = null

export function getSupabaseAdmin(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !serviceKey) return null

  if (!cached) {
    cached = createClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    })
  }
  return cached
}

export type AgentConversationRow = {
  id: string
  session_id: string
  locale: string
  turns: AgentTurn[]
  user_agent: string | null
  created_at: string
  updated_at: string
}

export type AgentTurn = {
  role: "user" | "assistant"
  content: string
  tool_calls?: Array<{ name: string; args: Record<string, unknown> }>
  timestamp: string
}
