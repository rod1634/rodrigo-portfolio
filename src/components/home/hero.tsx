"use client"

import { useTranslations } from "next-intl"
import { motion } from "framer-motion"
import { ArrowRight, Download, Sparkles } from "lucide-react"
import { TrackedLink } from "@/components/analytics/tracked-link"

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
}

function scrollToWork() {
  document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })
}

export function Hero() {
  const t = useTranslations("hero")

  return (
    <section className="relative pt-36 pb-24 md:pt-44 md:pb-32 overflow-hidden">
      {/* Grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-100"
        style={{
          backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative max-w-[1060px] mx-auto px-6 md:px-8">
        {/* Eyebrow */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.05 }}
          className="flex items-center gap-3 mb-7"
        >
          <span
            className="block h-px w-6"
            style={{ background: "var(--text-tertiary)" }}
          />
          <span
            className="font-mono text-[11px] uppercase tracking-[0.12em]"
            style={{ color: "var(--text-tertiary)" }}
          >
            {t("eyebrow")}
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.15 }}
          className="font-display leading-[0.95] tracking-[-0.03em] mb-5"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "clamp(3rem, 7.5vw, 6.5rem)",
            color: "var(--text-primary)",
          }}
        >
          Rodrigo
          <br />
          Alvarez Dal Mas
        </motion.h1>

        {/* Descriptor */}
        <motion.p
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.25 }}
          className="mb-10 max-w-sm"
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "clamp(1rem, 2vw, 1.2rem)",
            color: "var(--text-secondary)",
            lineHeight: 1.5,
          }}
        >
          <strong style={{ color: "var(--text-primary)", fontWeight: 500 }}>
            {t("descriptor")}
          </strong>
          <br />
          {t("descriptorSub")}
        </motion.p>

        {/* Currently */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.35 }}
          className="flex flex-col gap-2 mb-10 max-w-xl"
        >
          <span
            className="font-mono text-[10px] uppercase tracking-[0.14em] inline-flex items-center gap-2"
            style={{ color: "var(--text-tertiary)" }}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-50"
                style={{ background: "var(--live)" }}
              />
              <span
                className="relative inline-flex rounded-full h-1.5 w-1.5"
                style={{ background: "var(--live)" }}
              />
            </span>
            {t("currentlyLabel")}
          </span>
          <p
            className="text-[13.5px] leading-[1.6] pl-3.5 border-l-2"
            style={{
              color: "var(--text-secondary)",
              borderColor: "var(--border)",
              fontFamily: "var(--font-sans)",
            }}
          >
            {t("currently")}
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.45 }}
          className="flex gap-3 flex-wrap"
        >
          <button
            onClick={scrollToWork}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-[13px] font-medium transition-opacity hover:opacity-80"
            style={{
              background: "var(--text-primary)",
              color: "var(--bg)",
              fontFamily: "var(--font-sans)",
            }}
          >
            {t("ctaWork")}
            <ArrowRight size={13} />
          </button>
          <TrackedLink
            event="cv_downloaded"
            eventData={{ lang: "en", source: "hero" }}
            href="/cv-en.pdf"
            download
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-[13px] border transition-all"
            style={{
              color: "var(--text-secondary)",
              borderColor: "var(--border)",
              fontFamily: "var(--font-sans)",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color = "var(--text-primary)"
              e.currentTarget.style.borderColor = "var(--border-hover)"
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = "var(--text-secondary)"
              e.currentTarget.style.borderColor = "var(--border)"
            }}
          >
            {t("ctaCv")}
            <Download size={13} />
          </TrackedLink>
        </motion.div>

        {/* Ask my AI agent */}
        <motion.button
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.55 }}
          onClick={() => window.dispatchEvent(new CustomEvent("ask-agent"))}
          className="mt-6 inline-flex items-center gap-2 text-[12px] font-mono uppercase tracking-[0.1em] transition-colors group"
          style={{ color: "var(--text-tertiary)" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-tertiary)")}
        >
          <Sparkles size={12} />
          {t("askAgent")}
          <ArrowRight
            size={12}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </motion.button>
      </div>
    </section>
  )
}
