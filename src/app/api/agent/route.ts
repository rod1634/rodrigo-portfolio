import { NextRequest, NextResponse } from "next/server"
import { ChatAnthropic } from "@langchain/anthropic"
import {
  HumanMessage,
  AIMessage,
  SystemMessage,
  type BaseMessage,
} from "@langchain/core/messages"
import { SYSTEM_PROMPT } from "@/lib/agent/system-prompt"
import { agentTools } from "@/lib/agent/tools"
import { getSupabaseAdmin, type AgentTurn } from "@/lib/supabase"

export const runtime = "nodejs"

type ClientMessage = {
  role: "user" | "assistant"
  content: string
}

type ToolCallAction = {
  name: string
  args: Record<string, unknown>
}

type AgentResponse = {
  reply: string
  toolCalls: ToolCallAction[]
}

function isValidUuid(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)
  )
}

function buildMessages(history: ClientMessage[], userMessage: string): BaseMessage[] {
  const msgs: BaseMessage[] = [new SystemMessage(SYSTEM_PROMPT)]
  for (const m of history.slice(-20)) {
    if (m.role === "user") msgs.push(new HumanMessage(m.content))
    else msgs.push(new AIMessage(m.content))
  }
  msgs.push(new HumanMessage(userMessage))
  return msgs
}

export async function POST(request: NextRequest) {
  let body: {
    sessionId?: string
    message?: string
    locale?: string
    history?: ClientMessage[]
  }

  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
  }

  const { sessionId, message, locale = "en", history = [] } = body

  if (!isValidUuid(sessionId)) {
    return NextResponse.json({ error: "Invalid sessionId" }, { status: 400 })
  }
  if (!message || typeof message !== "string" || message.length > 4000) {
    return NextResponse.json({ error: "Invalid message" }, { status: 400 })
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: "Agent is not configured" }, { status: 503 })
  }

  const llm = new ChatAnthropic({
    model: "claude-haiku-4-5-20251001",
    temperature: 0.5,
    apiKey: process.env.ANTHROPIC_API_KEY,
    maxTokens: 1024,
  })

  const llmWithTools = llm.bindTools(agentTools)
  const messages = buildMessages(history, message)

  let response: AIMessage
  try {
    response = (await llmWithTools.invoke(messages)) as AIMessage
  } catch (err) {
    console.error("Agent invoke failed:", err)
    return NextResponse.json({ error: "Agent failed to respond" }, { status: 500 })
  }

  const toolCalls: ToolCallAction[] = (response.tool_calls ?? []).map((tc) => ({
    name: tc.name,
    args: tc.args ?? {},
  }))

  let reply = ""
  if (typeof response.content === "string") {
    reply = response.content
  } else if (Array.isArray(response.content)) {
    reply = response.content
      .filter((block) => block.type === "text")
      .map((block) => (block as { text?: string }).text ?? "")
      .join("\n")
      .trim()
  }

  if (!reply && toolCalls.length > 0) {
    reply = "Here you go:"
  } else if (!reply) {
    reply = "I'm not sure how to answer that. Want to email me instead?"
  }

  const payload: AgentResponse = { reply, toolCalls }

  // Fire-and-forget logging - failure shouldn't break the response
  logTurn({
    sessionId: sessionId!,
    locale,
    userMessage: message,
    assistantReply: reply,
    toolCalls,
    userAgent: request.headers.get("user-agent") ?? undefined,
  }).catch((err) => console.error("Failed to log conversation:", err))

  return NextResponse.json(payload)
}

async function logTurn(args: {
  sessionId: string
  locale: string
  userMessage: string
  assistantReply: string
  toolCalls: ToolCallAction[]
  userAgent?: string
}) {
  const supabase = getSupabaseAdmin()
  if (!supabase) return

  const now = new Date().toISOString()
  const newTurns: AgentTurn[] = [
    { role: "user", content: args.userMessage, timestamp: now },
    {
      role: "assistant",
      content: args.assistantReply,
      tool_calls: args.toolCalls,
      timestamp: now,
    },
  ]

  // Read existing conversation (if any)
  const { data: existing, error: readErr } = await supabase
    .from("agent_conversations")
    .select("turns")
    .eq("session_id", args.sessionId)
    .maybeSingle()

  if (readErr) {
    console.error("Supabase read error:", readErr)
    return
  }

  if (existing) {
    const previousTurns = (existing.turns as AgentTurn[]) ?? []
    const { error } = await supabase
      .from("agent_conversations")
      .update({
        turns: [...previousTurns, ...newTurns],
        updated_at: now,
      })
      .eq("session_id", args.sessionId)
    if (error) console.error("Supabase update error:", error)
  } else {
    const { error } = await supabase.from("agent_conversations").insert({
      session_id: args.sessionId,
      locale: args.locale,
      turns: newTurns,
      user_agent: args.userAgent,
    })
    if (error) console.error("Supabase insert error:", error)
  }
}
