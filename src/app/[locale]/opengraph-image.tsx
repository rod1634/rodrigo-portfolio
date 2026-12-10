import { ImageResponse } from "next/og"
import { getTranslations } from "next-intl/server"
import { PERSON } from "@/lib/seo"
import { homeProjects } from "@/lib/projects"

export const alt = `${PERSON.name} - AI Product Engineer`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// ImageResponse renders outside the page, so CSS variables do not exist here.
// These literals mirror the Paper tokens (--bg, --text-primary, --text-secondary, --accent-work).
const PAPER = {
  bg: "#FAFAF9",
  text: "#111111",
  muted: "#6B6860",
  accent: "#8A6B2C",
}

type Props = { params: Promise<{ locale: string }> }

export default async function Image({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "hero" })
  const names = await Promise.all(
    homeProjects.map(async (project) => {
      const tp = await getTranslations({ locale, namespace: `projects.${project.slug}` })
      return tp("name")
    })
  )

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: PAPER.bg,
          color: PAPER.text,
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: PAPER.accent, letterSpacing: 4, textTransform: "uppercase" }}>
          {t("eyebrow")}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 96, fontWeight: 700, lineHeight: 1 }}>
            <span>Rodrigo</span>
            <span>Alvarez Dal Mas</span>
          </div>
          <div style={{ display: "flex", fontSize: 34, color: PAPER.muted }}>
            {names.join("  ·  ")}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: PAPER.muted }}>
          rodrigomatteo.com
        </div>
      </div>
    ),
    size
  )
}
