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
| Animation | Framer Motion + a hand-written scene engine | Framer Motion for entrances. The home page scene is plain TypeScript drawing SVG, driven by native scroll (sticky stage, no scroll-jacking) |
| Deployment | Vercel | CI from main branch |

---

## Theme System

Two themes: **Paper** (light, default) and **Void** (dark). Toggled by the user, persisted in localStorage via `portfolio-theme` key.

Strategy: `next-themes` sets `class="dark"` on `<html>`. CSS variables are defined in `globals.css` under `:root` (Paper) and `.dark` (Void). All components reference CSS variables directly — never hardcoded colors.

**Status badges and the pinned scene are the only color on the page.** Everything else is monochrome in both themes.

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
--paused          Grey, "Paused" status
--scene-*         Pinned scene only: neutral/soft puck colors, shade, lighting
```

The scene reads its colors from these variables (plus `--accent-work/about/quote`) at start and whenever the `.dark` class changes. Never hardcode a color in the scene engine.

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

Fonts loaded via `next/font/google` in `src/app/[locale]/layout.tsx`, with no external CDN request.

---

## Directory Structure

```
src/
  app/
    globals.css             Design tokens, theme variables, scene classes
    sitemap.ts, robots.ts   SEO files (sitemap carries en/es alternates)
    [locale]/
      layout.tsx            Root layout: <html lang>, fonts, Analytics, providers, Nav, Footer
      page.tsx              Home: pinned scene, project index, about, testimonial
      opengraph-image.tsx   Share image, per locale
      [slug]/page.tsx       One case study page per entry in lib/projects.ts (404 for any other slug)
      about/page.tsx        About page
    api/agent/              AI agent endpoints
  components/
    home/                   Home sections, hero chapter, project cards
      scene/                Pinned scene: layouts (data), engine (drawing), pinned-scene (React shell), chapters
    project/                Case study page
    about/                  About page
    seo/                    JSON-LD
    layout/                 Nav, footer
    ui/                     shadcn components
  lib/
    projects.ts             Source of truth for projects: slug, status, onHome, tags, links
    seo.ts                  Site URL, person facts, page metadata + hreflang helper
    agent/                  Agent system prompt and tools
  i18n/                     Locale list, message loader
  proxy.ts                  next-intl locale detection (Next.js 16)
messages/                   en.json, es.json (same key tree, always)
public/                     CVs, iframes/ (card previews), letters/
```

## Home page scene

`PinnedScene` pins a canvas on the left and scrolls five chapters on the right: hero, then Matteo, Noah, Vera, Ledger.
`scene-layouts.ts` holds where the 7 pucks stand in each chapter. `scene-engine.ts` blends two layouts by scroll position and draws SVG.
Chapter copy is server-rendered (so it is in the HTML for search engines); the engine only fades and slides it.
Chapter order lives in `SCENE_PROJECTS`. Chip labels come from `scene.<slug>.chips` in the messages.
Projects with `onHome: false` (Redii, paused) have a page, a sitemap entry and a link from About, but no chapter and no card on the home page.

---

## Adding a New Project

1. Add the entry to `src/lib/projects.ts` (the case study route, sitemap and footer links follow from it).
2. Add `projects.[slug]` strings to both message files.
3. To feature it on the home page, set `onHome: true`, add its slug to `SCENE_PROJECTS` with a layout in `scene-layouts.ts`, and add `scene.[slug]` copy and chips.
4. Add its iframe preview in `public/iframes/[slug].html`, and teach the agent about it in `src/lib/agent/system-prompt.ts`.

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
