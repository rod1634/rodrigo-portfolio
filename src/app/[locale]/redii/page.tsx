import { ProjectPage } from "@/components/project/project-page"

type Props = { params: Promise<{ locale: string }> }

export default async function RediiPage({ params }: Props) {
  const { locale } = await params
  return <ProjectPage slug="redii" locale={locale} />
}
