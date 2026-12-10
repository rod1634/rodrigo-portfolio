import { getTranslations } from "next-intl/server"
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react"
import { nextHomeProject, projects, statusBadgeClass, type Project } from "@/lib/projects"
import { ProjectCover } from "./project-cover"
import { AskAgentLink } from "@/components/home/ask-agent-link"
import { cn } from "@/lib/utils"

type Decision = { title: string; body: string }

type Props = {
  slug: Project["slug"]
  locale: string
}

export async function ProjectPage({ slug, locale }: Props) {
  const project = projects.find((p) => p.slug === slug)!
  const t = await getTranslations(`projects.${slug}`)
  const tPage = await getTranslations("projectPage")
  const decisions = t.raw("decisions.items") as Decision[]

  const isLive = project.status === "live"
  const next = nextHomeProject(slug)
  const tNext = next ? await getTranslations(`projects.${next.slug}`) : null

  return (
    <div className="max-w-[720px] mx-auto px-6 md:px-8 pt-28 md:pt-32 pb-32">
      {/* Back link */}
      <a
        href={`/${locale}#work`}
        className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] mb-12 transition-colors hover:text-[var(--text-secondary)]"
        style={{ color: "var(--text-tertiary)" }}
      >
        <ArrowLeft size={12} />
        {tPage("back")}
      </a>

      {/* Header */}
      <header className="flex flex-col gap-3.5 mb-9">
        <p
          className="font-mono text-[10px] uppercase tracking-[0.12em]"
          style={{ color: "var(--text-tertiary)" }}
        >
          {t("meta")}
        </p>
        <h1
          className="leading-[1] tracking-[-0.03em]"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "clamp(2.4rem, 5vw, 4rem)",
            color: "var(--text-primary)",
          }}
        >
          {t("name")}
        </h1>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.07em] px-2.5 py-1 rounded-full w-fit",
            statusBadgeClass[project.status]
          )}
        >
          {isLive && (
            <span className="relative flex h-1.5 w-1.5">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-50"
                style={{ background: "var(--live)" }}
              />
              <span
                className="relative inline-flex rounded-full h-1.5 w-1.5"
                style={{ background: "var(--live)" }}
              />
            </span>
          )}
          {t("status")}
        </span>
      </header>

      {/* Lede */}
      <p
        className="text-[16px] md:text-[17px] leading-[1.7] pl-5 border-l-2 mb-8"
        style={{
          color: "var(--text-secondary)",
          borderColor: "var(--border)",
        }}
      >
        {t("lede")}
      </p>

      {/* Cover */}
      <ProjectCover
        slug={slug}
        alt={t("name")}
        src={project.coverImage}
        iframeSrc={project.iframeSrc}
      />

      {/* Body */}
      <div className="flex flex-col gap-9">
        <Section
          label={t("sections.problem.label")}
          body={t("sections.problem.body")}
        />

        <Section
          label={t("sections.build.label")}
          body={t("sections.build.body")}
        />

        {/* Decisions */}
        <div className="flex flex-col gap-3">
          <SectionLabel label={t("decisions.label")} />
          <div className="flex flex-col mt-1">
            {decisions.map((d, i) => (
              <div
                key={i}
                className="py-4 border-b"
                style={{
                  borderColor: "var(--border)",
                  borderTopWidth: i === 0 ? "1px" : 0,
                  borderTopStyle: "solid",
                  borderTopColor: i === 0 ? "var(--border)" : undefined,
                }}
              >
                <div
                  className="font-mono text-[10px] mb-1"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div
                  className="text-[14px] font-medium mb-1"
                  style={{ color: "var(--text-primary)" }}
                >
                  {d.title}
                </div>
                <div
                  className="text-[14px] leading-[1.65]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {d.body}
                </div>
              </div>
            ))}
          </div>
        </div>

        <Section
          label={t("sections.outcome.label")}
          body={t("sections.outcome.body")}
        />
      </div>

      {/* Footer */}
      <footer
        className="mt-12 pt-8 border-t flex flex-col gap-4"
        style={{ borderColor: "var(--border)" }}
      >
        <SectionLabel label={tPage("stack")} />
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] px-2 py-0.5 rounded border"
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
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[12px] px-3.5 py-2 rounded-md border transition-all w-fit mt-2"
            style={{
              color: "var(--text-secondary)",
              borderColor: "var(--border)",
            }}
          >
            <ExternalLink size={12} />
            {tPage("viewLive")}
          </a>
        )}
      </footer>

      {/* Next project: keeps the reader moving through the case studies */}
      {next && tNext && (
        <a
          href={`/${locale}/${next.slug}`}
          className="group mt-10 pt-8 border-t flex items-center justify-between gap-4 transition-colors"
          style={{ borderColor: "var(--border)" }}
        >
          <span className="flex flex-col gap-1">
            <span
              className="font-mono text-[9px] uppercase tracking-[0.12em]"
              style={{ color: "var(--text-tertiary)" }}
            >
              {tPage("next")}
            </span>
            <span
              className="text-[18px] font-semibold tracking-[-0.01em]"
              style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
            >
              {tNext("name")}
            </span>
            <span className="text-[13px]" style={{ color: "var(--text-secondary)" }}>
              {tNext("meta")}
            </span>
          </span>
          <ArrowRight
            size={18}
            className="transition-transform group-hover:translate-x-1"
            style={{ color: "var(--text-tertiary)" }}
          />
        </a>
      )}

      {/* Ask my agent about this project */}
      <div
        className="mt-10 pt-8 border-t flex items-center justify-between gap-4 flex-wrap"
        style={{ borderColor: "var(--border)" }}
      >
        <p
          className="text-[13px]"
          style={{ color: "var(--text-secondary)" }}
        >
          {tPage("askAgentPrompt", { project: t("name") })}
        </p>
        <AskAgentLink
          label={tPage("askAgentLabel")}
          message={tPage("askAgentMessage", { project: t("name") })}
        />
      </div>
    </div>
  )
}

function SectionLabel({ label }: { label: string }) {
  return (
    <div
      className="font-mono text-[9px] uppercase tracking-[0.12em] flex items-center gap-2.5"
      style={{ color: "var(--text-tertiary)" }}
    >
      <span
        className="block w-4 h-px"
        style={{ background: "var(--text-tertiary)" }}
      />
      {label}
    </div>
  )
}

function Section({ label, body }: { label: string; body: string }) {
  return (
    <div className="flex flex-col gap-2.5">
      <SectionLabel label={label} />
      <p
        className="text-[15px] leading-[1.8]"
        style={{ color: "var(--text-secondary)" }}
      >
        {body}
      </p>
    </div>
  )
}
