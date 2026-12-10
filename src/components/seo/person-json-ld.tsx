import { getTranslations } from "next-intl/server"
import { PERSON, SITE_URL } from "@/lib/seo"

type Props = { locale: string }

/** schema.org Person for the home page. Facts here must match the About page. */
export async function PersonJsonLd({ locale }: Props) {
  const t = await getTranslations({ locale, namespace: "metadata" })

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSON.name,
    url: `${SITE_URL}/${locale}`,
    image: `${SITE_URL}/me.jpg`,
    jobTitle: "AI Engineer",
    description: t("home.description"),
    worksFor: {
      "@type": "Organization",
      name: PERSON.employer.name,
      url: PERSON.employer.url,
    },
    alumniOf: { "@type": "CollegeOrUniversity", name: PERSON.university },
    sameAs: [PERSON.linkedin, PERSON.github],
  }

  return (
    <script
      type="application/ld+json"
      // "<" is escaped so the JSON can never close the script tag early.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(person).replace(/</g, "\\u003c"),
      }}
    />
  )
}
