import { AboutPage } from "@/components/about/about-page"

type Props = { params: Promise<{ locale: string }> }

export default async function Page({ params }: Props) {
  const { locale } = await params
  return <AboutPage locale={locale} />
}
