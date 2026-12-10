import { getTranslations } from "next-intl/server"
import { ArrowRight } from "lucide-react"
import { TrackedLink } from "@/components/analytics/tracked-link"
import { projects, statusBadgeClass, type Project } from "@/lib/projects"
import { cn } from "@/lib/utils"
import { Chapter, Eyebrow } from "./chapter"

type Props = {
  slug: Project["slug"]
  /** Chapter position in the scene (1 = first project). */
  index: number
  locale: string
}

// Section accent per project, matching the chapter bands lower on the page.
const ACCENT: Partial<Record<Project["slug"], string>> = {
  matteo: "var(--accent-work)",
  noah: "var(--accent-work)",
  vera: "var(--accent-about)",
  ledger: "var(--accent-about)",
}

/** One project chapter of the pinned scene. Server-rendered, so the copy is in the HTML for search engines. */
export async function ProjectChapter({ slug, index, locale }: Props) {
  const project = projects.find((p) => p.slug === slug)!
  const t = await getTranslations({ locale, namespace: "scene" })
  const tProject = await getTranslations({ locale, namespace: `projects.${slug}` })
  const titleId = `chapter-${slug}-title`

  return (
    <Chapter index={index} id={`chapter-${slug}`} titleId={titleId} accent={ACCENT[slug]}>
      <Eyebrow number={String(index).padStart(2, "0")}>{tProject("name")}</Eyebrow>
      <h2
        id={titleId}
        className="mb-3.5 leading-[0.98] tracking-[-0.025em]"
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: "clamp(26px, 3.3vw, 42px)",
          color: "var(--text-primary)",
        }}
      >
        {t(`${slug}.line1`)}
        <br />
        <em>{t(`${slug}.line2`)}</em>
      </h2>
      <p
        className="mb-4 max-w-[38ch] text-[13px] leading-[1.62]"
        style={{ color: "var(--text-secondary)" }}
      >
        {t(`${slug}.lede`)}
      </p>
      <div className="flex items-center gap-2.5">
        <span
          className={cn(
            "rounded-full px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.07em]",
            statusBadgeClass[project.status]
          )}
        >
          {tProject("status")}
        </span>
        <TrackedLink
          event="project_opened"
          eventData={{ slug, source: "scene" }}
          href={`/${locale}/${slug}`}
          className="inline-flex items-center gap-1.5 border-b pb-0.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors hover:text-[var(--text-secondary)]"
          style={{ color: "var(--text-primary)", borderColor: "var(--border-hover)" }}
        >
          {t(`${slug}.cta`)}
          <ArrowRight size={11} aria-hidden="true" />
        </TrackedLink>
      </div>
    </Chapter>
  )
}
