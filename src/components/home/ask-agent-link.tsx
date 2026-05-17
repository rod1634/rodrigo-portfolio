"use client"

import { Sparkles, ArrowRight } from "lucide-react"
import type { MouseEvent } from "react"

type Props = {
  label: string
  message?: string
  /** If true, prevent click from bubbling (useful when nested inside an anchor). */
  stopPropagation?: boolean
  className?: string
}

export function AskAgentLink({
  label,
  message,
  stopPropagation,
  className,
}: Props) {
  function handleClick(e: MouseEvent<HTMLButtonElement>) {
    if (stopPropagation) {
      e.preventDefault()
      e.stopPropagation()
    }
    window.dispatchEvent(new CustomEvent("ask-agent", { detail: { message } }))
  }

  return (
    <button
      onClick={handleClick}
      className={`inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.1em] transition-colors group ${className ?? ""}`}
      style={{ color: "var(--text-tertiary)" }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.color = "var(--text-primary)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.color = "var(--text-tertiary)")
      }
    >
      <Sparkles size={11} />
      {label}
      <ArrowRight
        size={11}
        className="transition-transform group-hover:translate-x-0.5"
      />
    </button>
  )
}
