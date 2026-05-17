import { ProjectPage } from "@/components/project/project-page"

type Props = { params: Promise<{ locale: string }> }

export default async function VeraPage({ params }: Props) {
  const { locale } = await params
  return <ProjectPage slug="vera" locale={locale} />
}
