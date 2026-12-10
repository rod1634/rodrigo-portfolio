import type { CSSProperties, ReactNode } from "react"

type Props = {
  /** Position in the scene, 0 = hero. The engine fades and slides chapters by this order. */
  index: number
  id: string
  /** Id of the heading inside, so the section has an accessible name. */
  titleId: string
  /** Section accent token, e.g. "var(--accent-work)". Colors the eyebrow number. */
  accent?: string
  children: ReactNode
}

/**
 * One screen of the pinned scene. Its height is exactly one viewport, because the
 * scene engine measures scroll progress in chapters. On phones the text starts below
 * the pinned scene (34svh) instead of beside it.
 */
export function Chapter({ index, id, titleId, accent, children }: Props) {
  return (
    <section
      id={id}
      data-chapter={index}
      aria-labelledby={titleId}
      className="flex h-svh flex-col justify-center pointer-events-auto pt-14 pr-0 md:pr-12 md:pl-2 max-md:justify-start max-md:pt-[calc(34svh+52px)] max-md:[@media(min-height:780px)]:justify-center will-change-[opacity,transform]"
      style={{ "--chapter-accent": accent ?? "var(--text-secondary)" } as CSSProperties}
    >
      {children}
    </section>
  )
}

export function Eyebrow({ number, children }: { number?: string; children: ReactNode }) {
  return (
    <div
      className="mb-3.5 flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.14em]"
      style={{ color: "var(--text-tertiary)" }}
    >
      {number && (
        <b className="font-medium" style={{ color: "var(--chapter-accent)" }}>
          {number}
        </b>
      )}
      <span className="block h-px w-[26px]" style={{ background: "var(--text-tertiary)" }} />
      {children}
    </div>
  )
}
