import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { ProjectPage } from "@/components/project/project-page"
import { routing } from "@/i18n/routing"
import { projects } from "@/lib/projects"
import { pageMetadata } from "@/lib/seo"

type Props = { params: Promise<{ locale: string; slug: string }> }

// Only the slugs in `projects` exist. Any other slug is a 404, not a render attempt.
export const dynamicParams = false

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug }))
  )
}

function findProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const project = findProject(slug)
  if (!project) return {}

  const t = await getTranslations({ locale, namespace: `projects.${project.slug}` })
  const tMeta = await getTranslations({ locale, namespace: "metadata" })

  return pageMetadata({
    locale,
    path: `/${project.slug}`,
    title: tMeta("caseStudyTitle", { name: t("name") }),
    description: t("description"),
  })
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params
  const project = findProject(slug)
  if (!project) notFound()

  setRequestLocale(locale)
  return <ProjectPage slug={project.slug} locale={locale} />
}
