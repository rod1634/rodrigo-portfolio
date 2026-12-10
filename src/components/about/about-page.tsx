import { getTranslations } from "next-intl/server"
import Image from "next/image"
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react"
import { experiments } from "@/lib/experiments"
import { SectionHeader } from "@/components/home/section-header"
import { EmployerLink } from "@/components/home/employer-link"
import { homeProjects, projects } from "@/lib/projects"

type Props = { locale: string }

const NARROW = "max-w-[760px] mx-auto px-6 md:px-8"

export async function AboutPage({ locale }: Props) {
  const t = await getTranslations("aboutPage")
  const tHero = await getTranslations("hero")
  const tAbout = await getTranslations("about")
  const tProjects = await getTranslations("projects")
  const earlier = projects.find((project) => !project.onHome)
  const skills = t.raw("skills") as Record<
    string,
    { name: string; level: number; detail: string }
  >
  const certs = t.raw("certs") as Record<string, string>
  const recommendations = t.raw("recommendations") as Record<
    string,
    { quote: string; name: string; role: string; letter: string }
  >
  const exps = t.raw("experiments") as Record<
    string,
    { name: string; description: string; linkLabel: string }
  >

  return (
    <div>
      {/* ─── Profile chapter - no band, sits below the page title ─── */}
      <div className={`${NARROW} pt-28 md:pt-32 pb-16`}>
        <a
          href={`/${locale}`}
          className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] mb-12 transition-colors hover:text-[var(--text-secondary)]"
          style={{ color: "var(--text-tertiary)" }}
        >
          <ArrowLeft size={12} />
          {t("back")}
        </a>

        <header className="flex flex-col md:flex-row md:items-end gap-8 mb-12">
          <div
            className="relative overflow-hidden rounded-xl border flex-shrink-0"
            style={{ borderColor: "var(--border)", width: 180, height: 180 }}
          >
            <Image
              src="/me.jpg"
              alt="Rodrigo Alvarez Dal Mas"
              fill
              className="object-cover"
              sizes="180px"
              priority
            />
          </div>
          <div className="flex flex-col gap-3 flex-1">
            <p
              className="font-mono text-[10px] uppercase tracking-[0.12em]"
              style={{ color: "var(--text-tertiary)" }}
            >
              {t("pageTitle")}
            </p>
            <h1
              className="leading-[1] tracking-[-0.03em]"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)",
                color: "var(--text-primary)",
              }}
            >
              Rodrigo
              <br />
              Alvarez Dal Mas
            </h1>
          </div>
        </header>

        <section className="flex flex-col gap-4 mb-12">
          <BioParagraph>{tAbout("bio1")}</BioParagraph>
          <BioParagraph>{tAbout("bio2")}</BioParagraph>
          <BioParagraph>{tAbout("bio3")}</BioParagraph>
        </section>

        <section
          className="grid grid-cols-1 gap-y-5 pl-5 border-l-2"
          style={{ borderColor: "var(--border)" }}
        >
          <StatusRow
            label={t("currentlyLabel")}
            value={tHero.rich("currently", {
              a: (chunks) => <EmployerLink>{chunks}</EmployerLink>,
            })}
            showDot
          />
          <StatusRow
            label={t("buildingTowardLabel")}
            value={t("buildingToward")}
          />
          <StatusRow label={t("openToLabel")} value={t("openTo")} />
        </section>

        <section className="mt-12 flex flex-col gap-4">
          <SectionLabel label={t("workLabel")} />
          <ul className="flex flex-col">
            {homeProjects.map((project) => (
              <li key={project.slug} className="border-b" style={{ borderColor: "var(--border)" }}>
                <a
                  href={`/${locale}/${project.slug}`}
                  className="group flex items-baseline justify-between gap-4 py-3 transition-colors hover:bg-[var(--bg-surface)] -mx-3 px-3 rounded-md"
                >
                  <span className="text-[14px] font-medium" style={{ color: "var(--text-primary)" }}>
                    {tProjects(`${project.slug}.name`)}
                  </span>
                  <span className="text-[12px] text-right" style={{ color: "var(--text-tertiary)" }}>
                    {tProjects(`${project.slug}.meta`)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          {earlier && (
            <p className="text-[13px]" style={{ color: "var(--text-tertiary)" }}>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] mr-2">
                {t("earlierLabel")}
              </span>
              {t.rich("earlier", {
                a: (chunks) => (
                  <a
                    href={`/${locale}/${earlier.slug}`}
                    className="underline underline-offset-2 transition-colors hover:text-[var(--text-primary)]"
                  >
                    {chunks}
                  </a>
                ),
              })}
            </p>
          )}
        </section>
      </div>

      {/* ─── Background chapter ─── */}
      <SectionHeader
        compact
        accent="about"
        eyebrow={t("chapters.backgroundEyebrow")}
        title={t("chapters.backgroundTitle")}
        containerClassName={NARROW}
      />
      <div className={`${NARROW} pt-12 pb-16`}>
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-14">
          <div className="flex flex-col gap-3">
            <SectionLabel label={t("languagesLabel")} />
            <ul className="flex flex-col gap-1.5">
              <li
                className="text-[14px]"
                style={{ color: "var(--text-secondary)" }}
              >
                {t("languages.english")}
              </li>
              <li
                className="text-[14px]"
                style={{ color: "var(--text-secondary)" }}
              >
                {t("languages.spanish")}
              </li>
              <li
                className="text-[14px]"
                style={{ color: "var(--text-secondary)" }}
              >
                {t("languages.italian")}
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <SectionLabel label={t("educationLabel")} />
            <p
              className="text-[14px]"
              style={{ color: "var(--text-secondary)" }}
            >
              {t("education")}
            </p>
          </div>
        </section>

        <section className="mb-14">
          <SectionLabel label={t("skillsLabel")} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 mt-6">
            {Object.entries(skills).map(([key, skill]) => (
              <SkillRow
                key={key}
                name={skill.name}
                level={skill.level}
                detail={skill.detail}
              />
            ))}
          </div>
        </section>

        <section>
          <SectionLabel label={t("certsLabel")} />
          <ul className="flex flex-col mt-4">
            {Object.entries(certs).map(([key, cert]) => (
              <li
                key={key}
                className="py-3 border-b text-[14px]"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-secondary)",
                }}
              >
                {cert}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* ─── Experiments chapter ─── */}
      <SectionHeader
        compact
        accent="work"
        eyebrow={t("chapters.experimentsEyebrow")}
        title={t("chapters.experimentsTitle")}
        containerClassName={NARROW}
      />
      <div className={`${NARROW} pt-12 pb-16`}>
        <p
          className="text-[13px] mb-6"
          style={{ color: "var(--text-tertiary)" }}
        >
          {t("experimentsIntro")}
        </p>
        <div className="flex flex-col">
          {experiments.map((exp) => {
            const expContent = exps[exp.slug]
            if (!expContent) return null
            return (
              <a
                key={exp.slug}
                href={exp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-4 border-b flex items-start justify-between gap-4 transition-colors hover:bg-[var(--bg-surface)] -mx-3 px-3 rounded-md"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="text-[14px] font-medium"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {expContent.name}
                    </span>
                    <span
                      className="font-mono text-[10px]"
                      style={{ color: "var(--text-tertiary)" }}
                    >
                      {exp.year}
                    </span>
                  </div>
                  <p
                    className="text-[13px] leading-[1.55]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {expContent.description}
                  </p>
                </div>
                <ArrowUpRight
                  size={16}
                  className="flex-shrink-0 mt-1 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  style={{ color: "var(--text-tertiary)" }}
                />
              </a>
            )
          })}
        </div>
      </div>

      {/* ─── Recommendations chapter ─── */}
      <SectionHeader
        compact
        accent="quote"
        eyebrow={t("chapters.recommendationsEyebrow")}
        title={t("chapters.recommendationsTitle")}
        containerClassName={NARROW}
      />
      <div
        id="recommendations"
        className={`${NARROW} pt-12 pb-32 scroll-mt-[80px]`}
      >
        <div className="flex flex-col gap-10">
          {Object.entries(recommendations).map(([key, rec]) => (
            <Recommendation
              key={key}
              quote={rec.quote}
              name={rec.name}
              role={rec.role}
              letter={rec.letter}
              readLetterLabel={t("readLetter")}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Sub-components ───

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

function BioParagraph({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-[15px] leading-[1.8]"
      style={{ color: "var(--text-secondary)" }}
    >
      {children}
    </p>
  )
}

function StatusRow({
  label,
  value,
  showDot,
}: {
  label: string
  value: React.ReactNode
  showDot?: boolean
}) {
  return (
    <div className="grid grid-cols-[100px_1fr] gap-3 items-baseline">
      <div
        className="font-mono text-[10px] uppercase tracking-[0.12em] flex items-center gap-1.5"
        style={{ color: "var(--text-tertiary)" }}
      >
        {showDot && (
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
        {label}
      </div>
      <p
        className="text-[13px] leading-[1.6]"
        style={{ color: "var(--text-secondary)" }}
      >
        {value}
      </p>
    </div>
  )
}

function SkillRow({
  name,
  level,
  detail,
}: {
  name: string
  level: number
  detail: string
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span
          className="text-[13px] font-medium"
          style={{ color: "var(--text-primary)" }}
        >
          {name}
        </span>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((dot) => (
            <span
              key={dot}
              className="w-1.5 h-1.5 rounded-full"
              style={{
                background:
                  dot <= level ? "var(--text-primary)" : "var(--border)",
              }}
            />
          ))}
        </div>
      </div>
      <p
        className="text-[12px] leading-[1.55]"
        style={{ color: "var(--text-tertiary)" }}
      >
        {detail}
      </p>
    </div>
  )
}

function Recommendation({
  quote,
  name,
  role,
  letter,
  readLetterLabel,
}: {
  quote: string
  name: string
  role: string
  letter: string
  readLetterLabel: string
}) {
  return (
    <div
      className="flex flex-col gap-3 pl-5 border-l-2"
      style={{ borderColor: "var(--border)" }}
    >
      <p
        className="text-[16px] leading-[1.7]"
        style={{
          color: "var(--text-primary)",
          fontFamily: "var(--font-sans)",
        }}
      >
        {quote}
      </p>
      <div className="flex flex-col gap-1">
        <span
          className="text-[13px] font-medium"
          style={{ color: "var(--text-primary)" }}
        >
          - {name}
        </span>
        <span
          className="font-mono text-[11px]"
          style={{ color: "var(--text-tertiary)" }}
        >
          {role}
        </span>
        <a
          href={letter}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] mt-1 transition-colors w-fit"
          style={{ color: "var(--text-secondary)" }}
        >
          <Download size={11} />
          {readLetterLabel}
        </a>
      </div>
    </div>
  )
}
