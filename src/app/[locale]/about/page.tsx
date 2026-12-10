import type { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { AboutPage } from "@/components/about/about-page"
import { pageMetadata } from "@/lib/seo"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "metadata.about" })
  return pageMetadata({
    locale,
    path: "/about",
    title: t("title"),
    description: t("description"),
  })
}

export default async function Page({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  return <AboutPage locale={locale} />
}
