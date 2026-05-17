import { ReactNode } from "react"

type Accent = "work" | "about" | "quote"

type Props = {
  accent: Accent
  eyebrow: string
  title: string
  side?: ReactNode
  compact?: boolean
  containerClassName?: string
}

const accentClass: Record<Accent, string> = {
  work: "sec-work",
  about: "sec-about",
  quote: "sec-quote",
}

export function SectionHeader({
  accent,
  eyebrow,
  title,
  side,
  compact = false,
  containerClassName = "max-w-[1060px] mx-auto px-6 md:px-8",
}: Props) {
  return (
    <header
      className={`section-header ${accentClass[accent]}${
        compact ? " section-header--compact" : ""
      }`}
    >
      <div className={`section-header__inner ${containerClassName}`}>
        <div>
          <div className="section-header__eyebrow">{eyebrow}</div>
          <h2 className="section-header__title">{title}</h2>
        </div>
        {side ? <p className="section-header__side">{side}</p> : null}
      </div>
    </header>
  )
}
