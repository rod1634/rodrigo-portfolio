import type { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { HeroChapter } from "@/components/home/hero-chapter"
import { PinnedScene } from "@/components/home/scene/pinned-scene"
import { ProjectChapter } from "@/components/home/scene/project-chapter"
import { SCENE_PROJECTS } from "@/components/home/scene/scene-layouts"
import { Projects } from "@/components/home/projects"
import { About } from "@/components/home/about"
import { Testimonial } from "@/components/home/testimonial"
import { PersonJsonLd } from "@/components/seo/person-json-ld"
import { pageMetadata } from "@/lib/seo"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "metadata.home" })
  return pageMetadata({
    locale,
    path: "",
    title: t("title"),
    description: t("description"),
    absoluteTitle: true,
  })
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <PersonJsonLd locale={locale} />
      <PinnedScene>
        <HeroChapter />
        {SCENE_PROJECTS.map((slug, i) => (
          <ProjectChapter key={slug} slug={slug} index={i + 1} locale={locale} />
        ))}
      </PinnedScene>
      <Projects locale={locale} />
      <About />
      <Testimonial locale={locale} />
    </>
  )
}
