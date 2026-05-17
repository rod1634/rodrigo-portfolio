import { getTranslations } from "next-intl/server"
import { ProjectCard } from "./project-card"
import { projects } from "@/lib/projects"

type Props = { locale: string }

export async function Projects({ locale }: Props) {
  const t = await getTranslations("projects")

  return (
    <section id="work" className="scroll-mt-[72px]">
      {/* Divider */}
      <div style={{ borderTop: "1px solid var(--border)" }} />

      <div className="max-w-[1060px] mx-auto px-6 md:px-8">
        {/* Section label */}
        <div className="flex items-center gap-4 py-12">
          <span
            className="font-mono text-[10px] uppercase tracking-[0.12em] whitespace-nowrap"
            style={{ color: "var(--text-tertiary)" }}
          >
            {t("sectionLabel")}
          </span>
          <div
            className="flex-1 h-px"
            style={{ background: "var(--border)" }}
          />
        </div>

        {/* Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 mb-20 rounded-xl overflow-hidden border"
          style={{
            borderColor: "var(--border)",
            gap: "1px",
            background: "var(--border)",
          }}
        >
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  )
}
