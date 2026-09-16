import { ProjectPage } from "@/components/project/project-page"

type Props = { params: Promise<{ locale: string }> }

export default async function LedgerPage({ params }: Props) {
  const { locale } = await params
  return <ProjectPage slug="ledger" locale={locale} />
}
