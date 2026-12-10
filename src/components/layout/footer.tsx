"use client"

import { useLocale, useTranslations } from "next-intl"
import { Mail } from "lucide-react"
import { TrackedLink } from "@/components/analytics/tracked-link"
import { homeProjects } from "@/lib/projects"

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

// lucide-react dropped brand glyphs, so we hand-roll the GitHub mark - same
// approach as LinkedinIcon above.
function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.31-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 016 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.87.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.82 1.1.82 2.22 0 1.61-.02 2.9-.02 3.29 0 .32.22.7.83.58A12.01 12.01 0 0024 12.5C24 5.87 18.63.5 12 .5z" />
    </svg>
  )
}

export function Footer() {
  const t = useTranslations("footer")
  const tProjects = useTranslations("projects")
  const locale = useLocale()

  return (
    <footer
      className="border-t mt-auto"
      style={{ borderColor: "var(--border)" }}
    >
      <nav
        aria-label={t("work")}
        className="max-w-[1060px] mx-auto px-6 md:px-8 pt-7 flex flex-wrap items-center gap-x-5 gap-y-2"
      >
        <span
          className="font-mono text-[9px] uppercase tracking-widest"
          style={{ color: "var(--text-tertiary)" }}
        >
          {t("work")}
        </span>
        {homeProjects.map((project) => (
          <a
            key={project.slug}
            href={`/${locale}/${project.slug}`}
            className="text-[13px] transition-colors hover:text-[var(--text-primary)]"
            style={{ color: "var(--text-secondary)" }}
          >
            {tProjects(`${project.slug}.name`)}
          </a>
        ))}
        <a
          href={`/${locale}/about`}
          className="text-[13px] transition-colors hover:text-[var(--text-primary)]"
          style={{ color: "var(--text-secondary)" }}
        >
          {t("about")}
        </a>
      </nav>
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
            <TrackedLink
              event="cv_downloaded"
              eventData={{ lang: "en", source: "footer" }}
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
            </TrackedLink>
            <TrackedLink
              event="cv_downloaded"
              eventData={{ lang: "es", source: "footer" }}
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
            </TrackedLink>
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
            <GithubIcon size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
