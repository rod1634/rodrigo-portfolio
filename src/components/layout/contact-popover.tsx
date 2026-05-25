"use client"

import { useTranslations } from "next-intl"
import { Mail, ArrowUpRight, Github } from "lucide-react"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

function LinkedinIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

type Props = {
  variant?: "nav" | "drawer"
  onSelect?: () => void
}

export function ContactPopover({ variant = "nav", onSelect }: Props) {
  const t = useTranslations("nav")

  const triggerClass =
    variant === "nav"
      ? "text-[13px] transition-colors cursor-pointer"
      : "text-[15px] transition-colors text-left cursor-pointer"

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className={triggerClass}
          style={{ color: "var(--text-secondary)" }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.color = "var(--text-primary)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "var(--text-secondary)")
          }
        >
          {t("contact")}
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-56 p-1.5 rounded-xl border"
        style={{
          background: "var(--bg-elevated)",
          borderColor: "var(--border-hover)",
          boxShadow: "0 12px 32px rgba(0,0,0,0.18)",
        }}
      >
        <a
          href="mailto:rodrigoalvarezdalmas@gmail.com"
          onClick={onSelect}
          className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg transition-colors"
          style={{ color: "var(--text-primary)" }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "var(--bg-surface)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "transparent")
          }
        >
          <span className="flex items-center gap-2.5">
            <Mail size={14} style={{ color: "var(--text-secondary)" }} />
            <span className="text-[13px]">Email</span>
          </span>
          <span
            className="font-mono text-[10px]"
            style={{ color: "var(--text-tertiary)" }}
          >
            ↗
          </span>
        </a>
        <a
          href="https://www.linkedin.com/in/rodrigo-alvarez-dal-mas-320146219/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={onSelect}
          className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg transition-colors"
          style={{ color: "var(--text-primary)" }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "var(--bg-surface)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "transparent")
          }
        >
          <span className="flex items-center gap-2.5">
            <LinkedinIcon size={14} />
            <span className="text-[13px]">LinkedIn</span>
          </span>
          <ArrowUpRight
            size={12}
            style={{ color: "var(--text-tertiary)" }}
          />
        </a>
        <a
          href="https://github.com/rod1634"
          target="_blank"
          rel="noopener noreferrer"
          onClick={onSelect}
          className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg transition-colors"
          style={{ color: "var(--text-primary)" }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "var(--bg-surface)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "transparent")
          }
        >
          <span className="flex items-center gap-2.5">
            <Github size={14} style={{ color: "var(--text-secondary)" }} />
            <span className="text-[13px]">GitHub</span>
          </span>
          <ArrowUpRight
            size={12}
            style={{ color: "var(--text-tertiary)" }}
          />
        </a>
      </PopoverContent>
    </Popover>
  )
}
