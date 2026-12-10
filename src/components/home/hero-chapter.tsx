"use client"

import { useTranslations } from "next-intl"
import { MotionConfig, motion } from "framer-motion"
import { ArrowRight, Download, Sparkles } from "lucide-react"
import { TrackedLink } from "@/components/analytics/tracked-link"
import { EmployerLink } from "./employer-link"
import { Chapter, Eyebrow } from "./scene/chapter"

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
}

function scrollToFirstProject() {
  window.dispatchEvent(new CustomEvent("scene-goto", { detail: 1 }))
}

/** Chapter 0 of the pinned scene: the introduction. The only h1 on the home page. */
export function HeroChapter() {
  const t = useTranslations("hero")

  return (
    <Chapter index={0} id="chapter-intro" titleId="home-title">
      <MotionConfig reducedMotion="user">
      <motion.div
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.05 }}
      >
        <Eyebrow>{t("eyebrow")}</Eyebrow>
      </motion.div>

      <motion.h1
        id="home-title"
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.55, ease: "easeOut", delay: 0.15 }}
        className="hero-title mb-4 leading-[0.98] tracking-[-0.03em]"
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          color: "var(--text-primary)",
        }}
      >
        Rodrigo
        <br />
        Alvarez Dal Mas
      </motion.h1>

      <motion.p
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.55, ease: "easeOut", delay: 0.25 }}
        className="mb-4 max-w-[30ch] leading-[1.5]"
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "clamp(13px, 1.35vw, 16px)",
          color: "var(--text-secondary)",
        }}
      >
        <strong style={{ color: "var(--text-primary)", fontWeight: 500 }}>{t("descriptor")}</strong>
        <br />
        {t("descriptorSub")}
      </motion.p>

      <motion.div
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.35 }}
        className="mb-5 flex max-w-[44ch] flex-col gap-1.5"
      >
        <span
          className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]"
          style={{ color: "var(--text-tertiary)" }}
        >
          <span className="relative flex h-1.5 w-1.5">
            <span
              className="absolute inline-flex h-full w-full motion-safe:animate-ping rounded-full opacity-50"
              style={{ background: "var(--live)" }}
            />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ background: "var(--live)" }} />
          </span>
          {t("currentlyLabel")}
        </span>
        <p
          className="border-l-2 pl-3.5 text-[13px] leading-[1.6]"
          style={{ color: "var(--text-secondary)", borderColor: "var(--border)" }}
        >
          {t.rich("currently", { a: (chunks) => <EmployerLink>{chunks}</EmployerLink> })}
        </p>
      </motion.div>

      <motion.div
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.45 }}
        className="flex flex-wrap gap-2.5"
      >
        <button
          onClick={scrollToFirstProject}
          className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-[13px] font-medium transition-opacity hover:opacity-80"
          style={{ background: "var(--text-primary)", color: "var(--bg)" }}
        >
          {t("ctaWork")}
          <ArrowRight size={13} aria-hidden="true" />
        </button>
        <TrackedLink
          event="cv_downloaded"
          eventData={{ lang: "en", source: "hero" }}
          href="/cv-en.pdf"
          download
          className="inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 text-[13px] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
          style={{ color: "var(--text-secondary)", borderColor: "var(--border)" }}
        >
          {t("ctaCv")}
          <Download size={13} aria-hidden="true" />
        </TrackedLink>
      </motion.div>

      <motion.button
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.55 }}
        onClick={() => window.dispatchEvent(new CustomEvent("ask-agent"))}
        className="group mt-5 hidden w-fit items-center gap-2 md:inline-flex font-mono text-[11px] uppercase tracking-[0.1em] transition-colors hover:text-[var(--text-primary)]"
        style={{ color: "var(--text-tertiary)" }}
      >
        <Sparkles size={12} aria-hidden="true" />
        {t("askAgent")}
        <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </motion.button>
      </MotionConfig>
    </Chapter>
  )
}
