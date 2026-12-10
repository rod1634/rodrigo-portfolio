import { getTranslations } from "next-intl/server"
import { ProjectCard } from "./project-card"
import { SectionHeader } from "./section-header"
import { homeProjects } from "@/lib/projects"

type Props = { locale: string }

export async function Projects({ locale }: Props) {
  const t = await getTranslations("projects")

  return (
    <section id="work" className="scroll-mt-[72px]">
      <SectionHeader
        accent="work"
        eyebrow={t("sectionEyebrow")}
        title={t("sectionTitle")}
        side={t("sectionAside")}
      />

      <div className="max-w-[1060px] mx-auto px-6 md:px-8 pt-14">
        <div
          className="grid grid-cols-1 md:grid-cols-2 mb-20 rounded-xl overflow-hidden border"
          style={{
            borderColor: "var(--border)",
            gap: "1px",
            background: "var(--border)",
          }}
        >
          {homeProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  )
}
