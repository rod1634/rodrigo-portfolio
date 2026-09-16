import { ProjectPage } from "@/components/project/project-page"

type Props = { params: Promise<{ locale: string }> }

export default async function MatteoPage({ params }: Props) {
  const { locale } = await params
  return <ProjectPage slug="matteo" locale={locale} />
}
