"use client"

import { useTranslations } from "next-intl"
import { Mail, Github } from "lucide-react"

function LinkedinIcon({ size = 16 }: { size?: number }) {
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

export function Footer() {
  const t = useTranslations("footer")

  return (
    <footer
      className="border-t mt-auto"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="max-w-[1060px] mx-auto px-6 md:px-8 py-7 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <p
          className="font-mono text-[11px] tracking-wide"
          style={{ color: "var(--text-tertiary)" }}
        >
          {t("engineered")}
        </p>

        <div className="flex items-center gap-4 flex-wrap">
          {/* CV downloads */}
          <div className="flex items-center gap-2">
            <span
              className="font-mono text-[9px] uppercase tracking-widest"
              style={{ color: "var(--text-tertiary)" }}
            >
              {t("cv")}
            </span>
            <a
              href="/cv-en.pdf"
              download
              className="text-[12px] px-2.5 py-1 rounded-md border transition-all"
              style={{ color: "var(--text-secondary)", borderColor: "var(--border)" }}
              onMouseEnter={e => {
                e.currentTarget.style.color = "var(--text-primary)"
                e.currentTarget.style.borderColor = "var(--border-hover)"
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = "var(--text-secondary)"
                e.currentTarget.style.borderColor = "var(--border)"
              }}
            >
              {t("cvEn")}
            </a>
            <a
              href="/cv-es.pdf"
              download
              className="text-[12px] px-2.5 py-1 rounded-md border transition-all"
              style={{ color: "var(--text-secondary)", borderColor: "var(--border)" }}
              onMouseEnter={e => {
                e.currentTarget.style.color = "var(--text-primary)"
                e.currentTarget.style.borderColor = "var(--border-hover)"
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = "var(--text-secondary)"
                e.currentTarget.style.borderColor = "var(--border)"
              }}
            >
              {t("cvEs")}
            </a>
          </div>

          {/* Separator */}
          <div
            className="hidden md:block w-px h-4"
            style={{ background: "var(--border)" }}
          />

          {/* Icon links */}
          <a
            href="mailto:rodrigoalvarezdalmas@gmail.com"
            aria-label={t("email")}
            className="p-2 rounded-md transition-colors"
            style={{ color: "var(--text-secondary)" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--text-primary)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--text-secondary)")}
          >
            <Mail size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/rodrigo-alvarez-dal-mas-320146219/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("linkedin")}
            className="p-2 rounded-md transition-colors"
            style={{ color: "var(--text-secondary)" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--text-primary)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--text-secondary)")}
          >
            <LinkedinIcon size={16} />
          </a>
          <a
            href="https://github.com/rod1634"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("github")}
            className="p-2 rounded-md transition-colors"
            style={{ color: "var(--text-secondary)" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--text-primary)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--text-secondary)")}
          >
            <Github size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
