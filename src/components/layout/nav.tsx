"use client"

import { useTranslations } from "next-intl"
import { useRouter, usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { Moon, Sun, Menu } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ContactPopover } from "./contact-popover"
import { TrackedLink } from "@/components/analytics/tracked-link"
import { cn } from "@/lib/utils"

type NavProps = {
  locale: string
}

export function Nav({ locale }: NavProps) {
  const t = useTranslations("nav")
  const tFooter = useTranslations("footer")
  const router = useRouter()
  const pathname = usePathname()
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  function switchLocale(next: string) {
    const segments = pathname.split("/")
    segments[1] = next
    router.push(segments.join("/") || "/")
  }

  function toggleTheme() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  const isDark = mounted && resolvedTheme === "dark"

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-200",
        scrolled
          ? "backdrop-blur-md border-b"
          : "border-b border-transparent"
      )}
      style={{
        background: scrolled
          ? isDark
            ? "rgba(9,9,9,0.85)"
            : "rgba(250,250,249,0.85)"
          : "transparent",
        borderColor: scrolled ? "var(--border)" : "transparent",
      }}
    >
      <div className="max-w-[1060px] mx-auto px-6 md:px-8 h-14 flex items-center justify-between">
        {/* Logo */}
        <a
          href={`/${locale}`}
          className="font-mono text-[13px] tracking-wide"
          style={{ color: "var(--text-primary)" }}
        >
          RA
        </a>

        {/* Desktop right */}
        <div className="hidden md:flex items-center gap-5">
          <a
            href={`/${locale}/about`}
            className="text-[13px] transition-colors"
            style={{ color: "var(--text-secondary)" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--text-primary)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--text-secondary)")}
          >
            {t("about")}
          </a>
          <LocaleToggle locale={locale} onSwitch={switchLocale} />
          <ThemeToggle mounted={mounted} isDark={isDark} onToggle={toggleTheme} />
          <ContactPopover variant="nav" />
        </div>

        {/* Mobile: theme + hamburger */}
        <div className="flex md:hidden items-center gap-3">
          <ThemeToggle mounted={mounted} isDark={isDark} onToggle={toggleTheme} />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                aria-label="Open menu"
                className="p-1.5 rounded-md transition-colors"
                style={{ color: "var(--text-secondary)" }}
              >
                <Menu size={18} />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-64 border-l flex flex-col gap-8 pt-16 px-8"
              style={{ background: "var(--bg)", borderColor: "var(--border)" }}
            >
              <LocaleToggle locale={locale} onSwitch={(l) => { switchLocale(l); setOpen(false) }} />
              <a
                href={`/${locale}/about`}
                onClick={() => setOpen(false)}
                className="text-[15px]"
                style={{ color: "var(--text-secondary)" }}
              >
                {t("about")}
              </a>
              <ContactPopover variant="drawer" onSelect={() => setOpen(false)} />
              <div className="mt-auto">
                <div className="flex gap-3">
                  <TrackedLink
                    event="cv_downloaded"
                    eventData={{ lang: "en", source: "nav" }}
                    href="/cv-en.pdf"
                    className="text-[12px] px-3 py-1.5 rounded-md border transition-colors"
                    style={{ color: "var(--text-secondary)", borderColor: "var(--border)" }}
                  >
                    {tFooter("cvEn")}
                  </TrackedLink>
                  <TrackedLink
                    event="cv_downloaded"
                    eventData={{ lang: "es", source: "nav" }}
                    href="/cv-es.pdf"
                    className="text-[12px] px-3 py-1.5 rounded-md border transition-colors"
                    style={{ color: "var(--text-secondary)", borderColor: "var(--border)" }}
                  >
                    {tFooter("cvEs")}
                  </TrackedLink>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

function LocaleToggle({ locale, onSwitch }: { locale: string; onSwitch: (l: string) => void }) {
  return (
    <div
      className="flex gap-0.5 rounded-md p-0.5"
      style={{ background: "var(--bg-surface)", border: "1px solid var(--border)" }}
    >
      {(["en", "es"] as const).map((l) => (
        <button
          key={l}
          onClick={() => onSwitch(l)}
          className={cn(
            "font-mono text-[11px] px-2.5 py-1 rounded transition-all tracking-wider uppercase",
          )}
          style={{
            background: locale === l ? "var(--bg-elevated)" : "transparent",
            color: locale === l ? "var(--text-primary)" : "var(--text-tertiary)",
          }}
        >
          {l}
        </button>
      ))}
    </div>
  )
}

function ThemeToggle({ mounted, isDark, onToggle }: { mounted: boolean; isDark: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      aria-label="Toggle theme"
      className="p-1.5 rounded-md transition-colors"
      style={{ color: "var(--text-tertiary)" }}
      onMouseEnter={e => (e.currentTarget.style.color = "var(--text-secondary)")}
      onMouseLeave={e => (e.currentTarget.style.color = "var(--text-tertiary)")}
    >
      {mounted && isDark ? <Sun size={15} /> : <Moon size={15} />}
    </button>
  )
}
