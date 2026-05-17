import { getTranslations } from "next-intl/server"
import { ArrowRight } from "lucide-react"

type Props = { locale: string }

export async function Testimonial({ locale }: Props) {
  const t = await getTranslations("aboutPage")
  const rec = t.raw("recommendations.jcp") as {
    quote: string
    name: string
    role: string
  }

  return (
    <section>
      <div style={{ borderTop: "1px solid var(--border)" }} />

      <div className="max-w-[760px] mx-auto px-6 md:px-8 py-24 md:py-28 flex flex-col items-center text-center">
        <blockquote
          className="text-[18px] md:text-[20px] leading-[1.65] max-w-[620px]"
          style={{
            color: "var(--text-primary)",
            fontFamily: "var(--font-sans)",
          }}
        >
          &ldquo;{rec.quote}&rdquo;
        </blockquote>

        <div className="mt-7 flex flex-col items-center gap-1">
          <span
            className="text-[13px] font-medium"
            style={{ color: "var(--text-primary)" }}
          >
            — {rec.name}
          </span>
          <span
            className="font-mono text-[11px]"
            style={{ color: "var(--text-tertiary)" }}
          >
            {rec.role}
          </span>
        </div>

        <a
          href={`/${locale}/about#recommendations`}
          className="mt-8 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors hover:text-[var(--text-primary)]"
          style={{ color: "var(--text-tertiary)" }}
        >
          {locale === "es" ? "Más recomendaciones" : "More recommendations"}
          <ArrowRight size={11} />
        </a>
      </div>
    </section>
  )
}
