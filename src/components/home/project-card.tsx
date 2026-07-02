import { getTranslations } from "next-intl/server"
import { ExternalLink } from "lucide-react"
import { ProjectImage } from "./project-image"
import { AskAgentLink } from "./ask-agent-link"
import { TrackedLink } from "@/components/analytics/tracked-link"
import { statusBadgeClass, type Project } from "@/lib/projects"
import { cn } from "@/lib/utils"

type Props = {
  project: Project
  locale: string
}

export async function ProjectCard({ project, locale }: Props) {
  const t = await getTranslations(`projects.${project.slug}`)
  const tStatus = await getTranslations("projects")
  const Icon = project.icon

  const statusLabel =
    project.slug === "noah"
      ? tStatus("noah.status")
      : project.slug === "vera"
      ? tStatus("vera.status")
      : tStatus("redii.status")

  return (
    <TrackedLink
      event="project_opened"
      eventData={{ slug: project.slug }}
      href={`/${locale}/${project.slug}`}
      className={cn(
        "group flex flex-col transition-colors duration-150",
        "hover:bg-[var(--bg-surface)]"
      )}
      style={{ background: "var(--bg)" }}
    >
      {/* Image area */}
      <ProjectImage
        slug={project.slug}
        alt={t("name")}
        src={project.coverImage}
        iframeSrc={project.iframeSrc}
      />

      {/* Card body */}
      <div className="flex flex-col gap-3 p-6 flex-1">
        {/* Top row: icon + status */}
        <div className="flex items-start justify-between">
          <div
            className="flex items-center justify-center w-8 h-8 rounded-lg border"
            style={{
              background: "var(--bg-surface)",
              borderColor: "var(--border)",
            }}
          >
            <Icon size={14} style={{ color: "var(--text-tertiary)" }} />
          </div>
          <span
            className={cn(
              "font-mono text-[9px] uppercase tracking-[0.07em] px-2.5 py-1 rounded-full",
              statusBadgeClass[project.status]
            )}
          >
            {statusLabel}
          </span>
        </div>

        {/* Name + meta */}
        <div>
          <div className="flex items-center gap-2">
            <h3
              className="text-[15px] font-semibold tracking-[-0.01em]"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--text-primary)",
              }}
            >
              {t("name")}
            </h3>
            {project.liveUrl && (
              <ExternalLink
                size={11}
                className="opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: "var(--text-tertiary)" }}
              />
            )}
          </div>
          <p
            className="font-mono text-[11px] mt-0.5"
            style={{ color: "var(--text-tertiary)" }}
          >
            {t("meta")}
          </p>
        </div>

        {/* Description */}
        <p
          className="text-[13px] leading-[1.6] flex-1"
          style={{ color: "var(--text-secondary)" }}
        >
          {t("description")}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] px-2 py-0.5 rounded border transition-colors duration-150"
              style={{
                color: "var(--text-tertiary)",
                borderColor: "var(--border)",
                background: "var(--bg-surface)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Ask my agent about this card */}
        <div
          className="pt-3 mt-1 border-t flex justify-end"
          style={{ borderColor: "var(--border)" }}
        >
          <AskAgentLink
            label={tStatus("askAgent")}
            message={tStatus("askAgentPrefill", { project: t("name") })}
            stopPropagation
          />
        </div>
      </div>
    </TrackedLink>
  )
}
