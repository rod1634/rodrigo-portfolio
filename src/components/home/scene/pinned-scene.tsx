"use client"

import { useEffect, useRef, useState } from "react"
import { useTranslations } from "next-intl"
import { createScene, type SceneHandle } from "./scene-engine"
import { SCENE_CHAPTERS } from "./scene-layouts"

type Props = {
  /** The chapters, in SCENE_CHAPTERS order. Rendered on the server, driven from here. */
  children: React.ReactNode
}

/**
 * The scroll-driven stage: a pinned canvas on one side, chapters of text on the
 * other. React owns the layout and the rail. The engine owns the canvas and the
 * per-frame work, and is created once the DOM exists.
 */
export function PinnedScene({ children }: Props) {
  const t = useTranslations("scene")
  const tProjects = useTranslations("projects")
  const tHero = useTranslations("hero")

  const trackRef = useRef<HTMLDivElement>(null)
  const hostRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<SceneHandle | null>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const track = trackRef.current
    const host = hostRef.current
    const text = textRef.current
    if (!track || !host || !text) return

    const chapters = Array.from(text.querySelectorAll<HTMLElement>("[data-chapter]"))
    const labels = SCENE_CHAPTERS.map((chapter) =>
      chapter === "hero" ? [] : (t.raw(`${chapter}.chips`) as string[])
    )

    const scene = createScene({ host, track, chapters, labels, onChapterChange: setActive })
    sceneRef.current = scene

    // Lets other components (the hero button) jump to a chapter without holding a ref to the engine.
    const onGoto = (event: Event) => scene.scrollToChapter((event as CustomEvent<number>).detail)
    window.addEventListener("scene-goto", onGoto)
    return () => {
      window.removeEventListener("scene-goto", onGoto)
      scene.destroy()
      sceneRef.current = null
    }
  }, [t])

  const chapterName = (chapter: (typeof SCENE_CHAPTERS)[number]) =>
    chapter === "hero" ? tHero("eyebrow") : tProjects(`${chapter}.name`)

  return (
    <div
      ref={trackRef}
      className="relative"
      style={{
        backgroundImage:
          "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
        backgroundSize: "56px 56px",
        backgroundPosition: "-1px -1px",
      }}
    >
      {/* Stage and chapters share one grid cell: the stage is pinned full width, the chapters scroll over its right side. */}
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 px-6 md:px-8">
        {/* No overflow-hidden ancestor above the sticky stage, or sticky breaks. */}
        <div className="relative [grid-area:1/1]">
          <div className="sticky top-14 h-[34svh] overflow-hidden md:top-0 md:h-svh">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-75"
              style={{ background: "radial-gradient(ellipse at 30% 50%, transparent 30%, var(--bg) 100%)" }}
            />
            {/* The canvas centers in the stage area left of the text, below the fixed nav. */}
            <div ref={hostRef} className="absolute inset-0 md:right-auto md:top-14 md:w-[59%]" />

            <div
              aria-hidden="true"
              className="absolute bottom-5 left-0 hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] transition-opacity duration-500 md:flex"
              style={{ color: "var(--text-tertiary)", opacity: active === 0 ? 1 : 0 }}
            >
              <span className="block h-[22px] w-px bg-current" />
              {t("scroll")}
            </div>
          </div>
        </div>

        {/* The chapter rail lives above the text layer, or the chapters (full height) would swallow its clicks. */}
        <div className="pointer-events-none sticky top-14 z-[4] h-[34svh] self-start [grid-area:1/1] md:top-0 md:h-svh">
          <nav
            aria-label={t("chapters")}
            className="pointer-events-auto absolute right-0 top-3 flex flex-row gap-1 md:top-1/2 md:flex-col md:gap-1 md:-translate-y-1/2"
          >
            {SCENE_CHAPTERS.map((chapter, i) => (
              <button
                key={chapter}
                type="button"
                aria-label={chapterName(chapter)}
                aria-current={i === active ? "true" : undefined}
                onClick={() => sceneRef.current?.scrollToChapter(i)}
                className="flex flex-col items-end gap-1 px-1.5 py-2 font-mono text-[9px] tracking-[0.1em] transition-colors md:flex-row md:items-center md:gap-2 md:px-0 md:py-1.5"
                style={{ color: i === active ? "var(--text-primary)" : "var(--text-tertiary)" }}
              >
                {String(i).padStart(2, "0")}
                <span
                  aria-hidden="true"
                  className="block h-[1.5px] bg-current transition-[width] duration-300"
                  style={{ width: i === active ? 22 : 8 }}
                />
              </button>
            ))}
          </nav>
        </div>

        {/* Chapters. On phones the text starts below the scene instead of beside it. */}
        <div ref={textRef} className="pointer-events-none relative z-[3] [grid-area:1/1] md:pl-[59%]">
          {children}
        </div>
      </div>
    </div>
  )
}
