import type { Metadata } from "next"
import { routing } from "@/i18n/routing"

export const SITE_URL = "https://www.rodrigomatteo.com"

export const PERSON = {
  name: "Rodrigo Alvarez Dal Mas",
  linkedin: "https://www.linkedin.com/in/rodrigo-alvarez-dal-mas-320146219/",
  github: "https://github.com/rod1634",
  employer: { name: "Ampersand", url: "https://thinkampersand.com" },
  university: "Universidad Católica Andrés Bello",
} as const

const OPEN_GRAPH_LOCALE: Record<string, string> = { en: "en_US", es: "es_ES" }

/** The path of a page inside a locale, e.g. "" (home), "/about", "/matteo". */
export type PagePath = "" | `/${string}`

/** Canonical + hreflang alternates. English is the x-default. */
export function pageAlternates(locale: string, path: PagePath): Metadata["alternates"] {
  return {
    canonical: `/${locale}${path}`,
    languages: {
      ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}${path}`])),
      "x-default": `/${routing.defaultLocale}${path}`,
    },
  }
}

type PageMetadataInput = {
  locale: string
  path: PagePath
  /** Page title. The layout title template appends the site name. */
  title: string
  description: string
  /** Use the title as-is, without the template (home page only). */
  absoluteTitle?: boolean
}

/** One place that builds the metadata every page shares, so no page forgets a field. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  absoluteTitle,
}: PageMetadataInput): Metadata {
  const image = `/${locale}/opengraph-image`
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: pageAlternates(locale, path),
    openGraph: {
      type: "website",
      url: `/${locale}${path}`,
      title,
      description,
      siteName: PERSON.name,
      locale: OPEN_GRAPH_LOCALE[locale],
      images: [{ url: image, width: 1200, height: 630, alt: `${PERSON.name} - AI Product Engineer` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  }
}
