# Portfolio — Context & Architecture

**Owner:** Rodrigo Alvarez Dal Mas  
**Purpose:** Production portfolio targeting technical founders at early-stage AI startups and recruiters. Proves PM + engineering depth through shipped projects, not resume claims.

---

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 16 (App Router) | Known stack, Vercel-native, i18n routing support |
| Language | TypeScript | Type safety across components and API routes |
| Styling | Tailwind v4 + CSS variables | Token-based theming, no runtime overhead |
| Components | shadcn/ui (Radix) | Accessible primitives, maps to our token layer |
| Themes | next-themes | `dark` class strategy, localStorage persistence |
| i18n | next-intl | App Router-native, `/[locale]/` routing |
| Animation | Framer Motion | Minimal use — entrance only, no scroll-jacking |
| Deployment | Vercel | CI from main branch |

---

## Theme System

Two themes: **Paper** (light, default) and **Void** (dark). Toggled by the user, persisted in localStorage via `portfolio-theme` key.

Strategy: `next-themes` sets `class="dark"` on `<html>`. CSS variables are defined in `globals.css` under `:root` (Paper) and `.dark` (Void). All components reference CSS variables directly — never hardcoded colors.

**Status badges are the only color on the page.** Everything else is monochrome in both themes.

### Token Reference

```
--bg              Page background
--bg-surface      Card / surface background
--bg-elevated     Elevated / hover state background
--border          Default border
--border-hover    Hovered border
--text-primary    Primary text
--text-secondary  Secondary / muted text
--text-tertiary   Placeholder / label text
--live            Green — "Live" status
--review          Amber — "App Store Review" status
--building        Blue — "Building" status
```

---

## i18n

- Locales: `en` (default), `es`
- Routing: `/en/...` and `/es/...` (always prefixed)
- Proxy: `src/proxy.ts` handles locale detection via next-intl
- Messages: `messages/en.json`, `messages/es.json`
- Server components: use `getTranslations()` from `next-intl/server`
- Client components: use `useTranslations()` from `next-intl`

**To add or update a string:**
1. Add the key to `messages/en.json`
2. Add the Spanish translation to `messages/es.json`
3. Reference with `t("key")` in the component

---

## Typography

| Variable | Font | Usage |
|---|---|---|
| `--font-display` (`var(--font-cormorant)`) | Cormorant Garamond 600/700 | Name in hero only |
| `--font-sans` (`var(--font-dm-sans)`) | DM Sans 300–600 | All body text, nav, footer |
| `--font-mono` (`var(--font-dm-mono)`) | DM Mono 400/500 | Tags, badges, labels, eyebrows |

Fonts loaded via `next/font/google` in `src/app/layout.tsx` — no external CDN request.

---

## Directory Structure

```
src/
  app/
    layout.tsx              Root layout — fonts, metadata
    globals.css             Design tokens, theme variables, base styles
    [locale]/
      layout.tsx            Locale layout — ThemeProvider, Nav, Footer, NextIntl
      page.tsx              Homepage
      noah/page.tsx         Noah project page
      vera/page.tsx         Vera project page
      redii/page.tsx        Redii project page
      about/page.tsx        About page
    api/
      agent/
        route.ts            AI agent POST endpoint (Phase 2)
  components/
    layout/
      nav.tsx               Nav — logo, locale toggle, theme toggle, mobile Sheet
      footer.tsx            Footer — engineered-by, CV downloads, links
    ui/                     shadcn components (button, sheet, badge)
    theme-provider.tsx      next-themes ThemeProvider wrapper
  i18n/
    routing.ts              Locale list and prefix config
    request.ts              Server-side message loader
  proxy.ts                  next-intl locale detection proxy (Next.js 16)
  lib/
    utils.ts                cn() helper (clsx + tailwind-merge)
messages/
  en.json                   English strings
  es.json                   Spanish strings
public/
  cv-en.pdf                 (add when ready)
  cv-es.pdf                 (add when ready)
  images/                   Project photos (add per project)
```

---

## Adding a New Project Page

1. Create `src/app/[locale]/[project-slug]/page.tsx` using the project page template
2. Add project strings to both `messages/en.json` and `messages/es.json` under a `projects.[slug]` key
3. Add a project card to the homepage projects section in `src/app/[locale]/page.tsx`
4. Drop the project image in `public/images/[slug]/`

---

## AI Agent (Phase 2 — not yet built)

Endpoint lives at `src/app/api/agent/route.ts`. Accepts `POST { message: string, locale: string }`, returns `{ reply: string }`.

Architecture to be designed in a separate co-engineer session. Planned approach: static system prompt with Rodrigo's full context, Vercel Edge runtime, no database. Future tool handlers go in `src/app/api/agent/tools/`.

---

## Shadcn Usage Convention

- Components live in `src/components/ui/`
- Add components with `npx shadcn@latest add [component]`
- Map shadcn CSS variables to our token layer — already done in `globals.css`
- Do not override shadcn component internals; extend via `className` prop and `cn()`

---

## Deployment

- Platform: Vercel
- Branch: `main` triggers production deploy
- Environment variables needed (Phase 2): `ANTHROPIC_API_KEY` for agent endpoint
- No database — all content is static, embedded in source

---

## LinkedIn URL

Placeholder set to `linkedin.com/in/rodrigoalvarezdalmas` — update in `src/components/layout/footer.tsx` when confirmed.
