import { getTranslations } from "next-intl/server"
import { SectionHeader } from "./section-header"

const aiTags = ["LangGraph", "LangChain", "Prompt Eng.", "Multi-agent", "RAG"]
const techTags = ["Next.js", "TypeScript", "SQL", "Python", "Vercel / CI-CD"]
const productTags = ["Product Strategy", "Roadmapping", "UX/UI", "Stakeholder Mgmt"]

function Tag({ label }: { label: string }) {
  return (
    <span
      className="font-mono text-[10px] px-2 py-0.5 rounded border"
      style={{
        color: "var(--text-tertiary)",
        borderColor: "var(--border)",
        background: "var(--bg-surface)",
      }}
    >
      {label}
    </span>
  )
}

export async function About() {
  const t = await getTranslations("about")

  return (
    <section>
      <SectionHeader
        accent="about"
        eyebrow={t("sectionEyebrow")}
        title={t("sectionTitle")}
        side={t("sectionAside")}
      />

      <div className="max-w-[1060px] mx-auto px-6 md:px-8 pt-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 pb-24">
          {/* Bio */}
          <div className="flex flex-col gap-4">
            <p
              className="text-[15px] leading-[1.75]"
              style={{ color: "var(--text-secondary)" }}
            >
              {t("bio1")}
            </p>
            <p
              className="text-[15px] leading-[1.75]"
              style={{ color: "var(--text-secondary)" }}
            >
              {t("bio2")}
            </p>
            <p
              className="text-[15px] leading-[1.75]"
              style={{ color: "var(--text-secondary)" }}
            >
              {t("bio3")}
            </p>
          </div>

          {/* Stack */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span
                className="font-mono text-[9px] uppercase tracking-[0.12em]"
                style={{ color: "var(--text-tertiary)" }}
              >
                {t("stackLabels.ai")}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {aiTags.map((tag) => <Tag key={tag} label={tag} />)}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span
                className="font-mono text-[9px] uppercase tracking-[0.12em]"
                style={{ color: "var(--text-tertiary)" }}
              >
                {t("stackLabels.technical")}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {techTags.map((tag) => <Tag key={tag} label={tag} />)}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span
                className="font-mono text-[9px] uppercase tracking-[0.12em]"
                style={{ color: "var(--text-tertiary)" }}
              >
                {t("stackLabels.product")}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {productTags.map((tag) => <Tag key={tag} label={tag} />)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
