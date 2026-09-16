"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { useTranslations, useLocale } from "next-intl"
import { track } from "@vercel/analytics"
import { Send, X, Info, ArrowUpRight, Download, Mail, RotateCcw } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

type ToolCall = {
  name: string
  args: Record<string, unknown>
}

type Message = {
  role: "agent" | "user"
  text: string
  toolCalls?: ToolCall[]
}

const SESSION_KEY = "portfolio-agent-session"
const HISTORY_KEY = "portfolio-agent-history"

function uuid() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID()
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === "x" ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

function LinkedinIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

export function AgentFab() {
  const t = useTranslations("agent")
  const locale = useLocale()

  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [sessionId, setSessionId] = useState<string>("")
  const [hydrated, setHydrated] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  // Hydrate session + history from localStorage on mount
  useEffect(() => {
    let sid = localStorage.getItem(SESSION_KEY)
    if (!sid) {
      sid = uuid()
      localStorage.setItem(SESSION_KEY, sid)
    }
    setSessionId(sid)

    try {
      const raw = localStorage.getItem(HISTORY_KEY)
      const stored = raw ? (JSON.parse(raw) as Message[]) : null
      if (stored && Array.isArray(stored) && stored.length > 0) {
        setMessages(stored)
      } else {
        setMessages([])
      }
    } catch {
      setMessages([])
    }

    setHydrated(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Persist messages to localStorage
  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(messages))
    } catch {
      // Storage full or disabled - fail silently
    }
  }, [messages, hydrated])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, loading])

  // Listen for events from "Ask about this" buttons that pre-fill prompts
  useEffect(() => {
    function handleAskAgent(e: Event) {
      const detail = (e as CustomEvent<{ message?: string }>).detail
      track("agent_opened", { source: "ask_about" })
      setOpen(true)
      if (detail?.message) {
        setInput(detail.message)
      }
    }
    window.addEventListener("ask-agent", handleAskAgent)
    return () => window.removeEventListener("ask-agent", handleAskAgent)
  }, [])

  const startNewConversation = useCallback(() => {
    const sid = uuid()
    try {
      localStorage.setItem(SESSION_KEY, sid)
      localStorage.removeItem(HISTORY_KEY)
    } catch {
      // Storage disabled - proceed in-memory only
    }
    setSessionId(sid)
    setMessages([])
    setInput("")
  }, [])

  const send = useCallback(async () => {
    const text = input.trim()
    if (!text || loading || !sessionId) return

    const userMsg: Message = { role: "user", text }
    const nextMessages = [...messages, userMsg]
    setMessages(nextMessages)
    setInput("")
    setLoading(true)

    const history = nextMessages
      .slice(0, -1) // drop the just-added user message (server gets it as `message`)
      .map((m) => ({
        role: m.role === "user" ? ("user" as const) : ("assistant" as const),
        content: m.text,
      }))

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, message: text, locale, history }),
      })
      if (!res.ok) throw new Error("Agent request failed")
      const data = (await res.json()) as { reply: string; toolCalls: ToolCall[] }
      setMessages((m) => [
        ...m,
        { role: "agent", text: data.reply, toolCalls: data.toolCalls },
      ])
    } catch {
      setMessages((m) => [...m, { role: "agent", text: t("errorReply") }])
    } finally {
      setLoading(false)
    }
  }, [input, loading, sessionId, messages, locale, t])

  return (
    <>
      {/* FAB */}
      <button
        onClick={() => {
          track("agent_opened", { source: "fab" })
          setOpen(true)
        }}
        className="fixed bottom-7 right-7 z-40 flex items-center gap-2.5 rounded-full px-4 py-3 border transition-all duration-200 hover:-translate-y-0.5"
        style={{
          background: "var(--bg-elevated)",
          borderColor: "var(--border-hover)",
          boxShadow: "0 8px 28px rgba(0,0,0,0.2)",
        }}
      >
        <span className="relative flex h-2 w-2">
          <span
            className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-50"
            style={{ background: "var(--live)" }}
          />
          <span
            className="relative inline-flex rounded-full h-2 w-2"
            style={{ background: "var(--live)" }}
          />
        </span>
        <span
          className="text-[13px] font-medium"
          style={{ fontFamily: "var(--font-sans)", color: "var(--text-primary)" }}
        >
          {t("fabLabel")}
        </span>
      </button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="right"
          showCloseButton={false}
          className="w-full sm:w-[400px] p-0 flex flex-col border-l"
          style={{
            background: "var(--bg-surface)",
            borderColor: "var(--border)",
          }}
        >
          {/* Accessibility - visually hidden, required by Radix Dialog */}
          <SheetTitle className="sr-only">{t("panelTitle")}</SheetTitle>
          <SheetDescription className="sr-only">{t("privacyText")}</SheetDescription>

          {/* Header */}
          <div
            className="flex items-center justify-between px-5 py-4 border-b flex-shrink-0"
            style={{ borderColor: "var(--border)" }}
          >
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-50"
                  style={{ background: "var(--live)" }}
                />
                <span
                  className="relative inline-flex rounded-full h-2 w-2"
                  style={{ background: "var(--live)" }}
                />
              </span>
              <span
                className="text-[13px] font-medium"
                style={{
                  fontFamily: "var(--font-sans)",
                  color: "var(--text-primary)",
                }}
              >
                {t("panelTitle")}
              </span>

              {/* Privacy info popover */}
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    aria-label={t("privacyLabel")}
                    className="p-1 rounded-md transition-colors"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    <Info size={12} />
                  </button>
                </PopoverTrigger>
                <PopoverContent
                  align="start"
                  className="w-64 p-3 rounded-lg border text-[12px] leading-[1.55]"
                  style={{
                    background: "var(--bg-elevated)",
                    borderColor: "var(--border-hover)",
                    color: "var(--text-secondary)",
                  }}
                >
                  {t("privacyText")}
                </PopoverContent>
              </Popover>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={startNewConversation}
                disabled={!hydrated || (messages.length === 0 && !loading)}
                aria-label={t("newConversation")}
                title={t("newConversation")}
                className="p-1.5 rounded-md transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                style={{ color: "var(--text-tertiary)" }}
                onMouseEnter={(e) => {
                  if (!e.currentTarget.disabled) e.currentTarget.style.color = "var(--text-primary)"
                }}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-tertiary)")}
              >
                <RotateCcw size={13} />
              </button>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="p-1.5 rounded-md transition-colors"
                style={{ color: "var(--text-tertiary)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-tertiary)")}
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3">
            {hydrated && messages.length === 0 && (
              <>
                <div
                  className="self-start max-w-[85%] px-3.5 py-2.5 rounded-xl rounded-bl-sm text-[13px] leading-[1.55] whitespace-pre-wrap"
                  style={{
                    background: "var(--bg-elevated)",
                    color: "var(--text-secondary)",
                  }}
                >
                  {t("greeting")}
                </div>
                <div
                  className="self-start max-w-[85%] px-3.5 py-2.5 rounded-xl rounded-bl-sm text-[13px] leading-[1.55] whitespace-pre-wrap"
                  style={{
                    background: "var(--bg-elevated)",
                    color: "var(--text-secondary)",
                  }}
                >
                  {t("intro")}
                </div>
              </>
            )}
            {messages.map((msg, i) => (
              <div key={i} className="flex flex-col gap-2">
                <div
                  className={cn(
                    "max-w-[85%] px-3.5 py-2.5 rounded-xl text-[13px] leading-[1.55] whitespace-pre-wrap",
                    msg.role === "user"
                      ? "self-end rounded-br-sm"
                      : "self-start rounded-bl-sm"
                  )}
                  style={
                    msg.role === "user"
                      ? { background: "var(--text-primary)", color: "var(--bg)" }
                      : {
                          background: "var(--bg-elevated)",
                          color: "var(--text-secondary)",
                        }
                  }
                >
                  {msg.text}
                </div>

                {/* Tool action buttons */}
                {msg.toolCalls && msg.toolCalls.length > 0 && (
                  <div className="self-start flex flex-col gap-1.5 max-w-[85%]">
                    {msg.toolCalls.map((tc, j) => (
                      <ToolActionButton key={j} call={tc} locale={locale} t={t} />
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div
                className="self-start px-3.5 py-2.5 rounded-xl rounded-bl-sm text-[13px]"
                style={{
                  background: "var(--bg-elevated)",
                  color: "var(--text-tertiary)",
                }}
              >
                <span className="animate-pulse">···</span>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div
            className="flex gap-2 px-4 py-4 border-t flex-shrink-0"
            style={{ borderColor: "var(--border)" }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault()
                  send()
                }
              }}
              placeholder={t("placeholder")}
              disabled={!hydrated || loading}
              className="flex-1 rounded-lg px-3.5 py-2.5 text-[13px] border outline-none transition-colors disabled:opacity-50"
              style={{
                background: "var(--bg-elevated)",
                borderColor: "var(--border)",
                color: "var(--text-primary)",
                fontFamily: "var(--font-sans)",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "var(--border-hover)")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
            />
            <button
              onClick={send}
              disabled={!input.trim() || loading || !hydrated}
              className="flex items-center justify-center w-10 h-10 rounded-lg transition-opacity disabled:opacity-30 flex-shrink-0"
              style={{ background: "var(--text-primary)" }}
            >
              <Send size={13} style={{ color: "var(--bg)" }} />
            </button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  )

  // ── Tool action button ──
  function ToolActionButton({
    call,
    locale,
    t,
  }: {
    call: ToolCall
    locale: string
    t: ReturnType<typeof useTranslations>
  }) {
    if (call.name === "show_project") {
      const slug = (call.args.slug as string) ?? "noah"
      const project = slug.charAt(0).toUpperCase() + slug.slice(1)
      return (
        <ActionLink
          href={`/${locale}/${slug}`}
          label={t("actions.openProject", { project })}
          icon={<ArrowUpRight size={12} />}
        />
      )
    }

    if (call.name === "download_cv") {
      const lang = (call.args.lang as string) ?? locale
      const isEs = lang === "es"
      return (
        <ActionLink
          href={isEs ? "/cv-es.pdf" : "/cv-en.pdf"}
          label={isEs ? t("actions.downloadCvEs") : t("actions.downloadCvEn")}
          download
          onClick={() => track("cv_downloaded", { lang: isEs ? "es" : "en", source: "agent" })}
          icon={<Download size={12} />}
        />
      )
    }

    if (call.name === "compose_email") {
      const subject = encodeURIComponent((call.args.subject as string) ?? "")
      const body = encodeURIComponent((call.args.body as string) ?? "")
      return (
        <ActionLink
          href={`mailto:rodrigoalvarezdalmas@gmail.com?subject=${subject}&body=${body}`}
          label={t("actions.sendEmail")}
          icon={<Mail size={12} />}
        />
      )
    }

    if (call.name === "share_contact") {
      return (
        <div className="flex flex-col gap-1.5">
          <ActionLink
            href="mailto:rodrigoalvarezdalmas@gmail.com"
            label={t("actions.sendEmail")}
            icon={<Mail size={12} />}
          />
          <ActionLink
            href="https://www.linkedin.com/in/rodrigo-alvarez-dal-mas-320146219/"
            label={t("actions.openLinkedin")}
            external
            icon={<LinkedinIcon size={12} />}
          />
        </div>
      )
    }

    return null
  }
}

function ActionLink({
  href,
  label,
  icon,
  download,
  external,
  onClick,
}: {
  href: string
  label: string
  icon: React.ReactNode
  download?: boolean
  external?: boolean
  onClick?: () => void
}) {
  const extra: React.AnchorHTMLAttributes<HTMLAnchorElement> = {}
  if (download) extra.download = ""
  if (external) {
    extra.target = "_blank"
    extra.rel = "noopener noreferrer"
  }
  return (
    <a
      href={href}
      {...extra}
      onClick={onClick}
      className="inline-flex items-center justify-between gap-3 px-3 py-2 rounded-md border text-[12px] transition-colors"
      style={{
        background: "var(--bg)",
        borderColor: "var(--border)",
        color: "var(--text-primary)",
      }}
    >
      <span className="flex items-center gap-2">
        {icon}
        <span>{label}</span>
      </span>
      <ArrowUpRight size={11} style={{ color: "var(--text-tertiary)" }} />
    </a>
  )
}
