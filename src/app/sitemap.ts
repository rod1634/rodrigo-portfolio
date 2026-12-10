import type { MetadataRoute } from "next"
import { routing } from "@/i18n/routing"
import { projects } from "@/lib/projects"
import { SITE_URL, type PagePath } from "@/lib/seo"

const PAGES: PagePath[] = ["", "/about", ...projects.map((p) => `/${p.slug}` as const)]

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.flatMap((locale) =>
    PAGES.map((path) => ({
      url: `${SITE_URL}/${locale}${path}`,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [l, `${SITE_URL}/${l}${path}`])
        ),
      },
    }))
  )
}
