# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Source of truth

`CONTEXT.md` is the architectural reference — tech stack, theme tokens, i18n flow, typography variables, directory layout, deploy target, and the planned AI-agent endpoint. Read it before making non-trivial changes. Do not duplicate its content into this file.

## Commands

```bash
npm run dev     # Next.js dev server (Turbopack). Default port 3000.
npm run build
npm start
```

There is no test suite, no linter script, and no typecheck script wired into npm. TypeScript is checked at build time by `next build`. Before starting a dev server, `curl -s -o /dev/null -w "%{http_code}" http://localhost:3000` — there is often one already running and a second instance will fail.

## Repo-specific conventions

- **Colors come from CSS variables, never literals.** All theming flows through `--bg`, `--text-primary`, `--accent-work`, etc. in `src/app/globals.css`. Both Paper (`:root`) and Void (`.dark`) variants must be updated together when adding a token.
- **Section chapter bands.** Major page sections use `<SectionHeader />` from `src/components/home/section-header.tsx` with an `accent` of `"work" | "about" | "quote"` (ochre / sage / blush). The component renders a full-bleed tinted band; pass `compact` for narrow-column pages like `/about`. The accent palette is wired in `globals.css` under `.sec-work / .sec-about / .sec-quote`.
- **Translations are paired.** Every string lives in both `messages/en.json` and `messages/es.json`. Adding a key in one without the other will throw at request time. Server components use `getTranslations()`; client components use `useTranslations()`.
- **Routing is locale-prefixed.** Pages live under `src/app/[locale]/...` and every URL is `/en/...` or `/es/...`. The next-intl middleware is `src/proxy.ts` (note: file is `proxy.ts`, not `middleware.ts` — this is the Next.js 16 convention).

## Working agreements

- **Do not commit directly to `main`** without explicit user confirmation. The `/commit` skill enforces this; respect it.
- **Static content only.** No database, no auth. The Supabase client referenced in `src/app/api/agent/route.ts` is for agent-turn logging; it is not user data.
- **AI agent endpoint** (`src/app/api/agent/route.ts`) uses Anthropic via LangChain on the Node runtime, with tools in `src/lib/agent/tools.ts` and the system prompt in `src/lib/agent/system-prompt.ts`. Requires `ANTHROPIC_API_KEY` and Supabase env vars.
- **`prototypes/`** holds standalone HTML design explorations. They are not part of the build — safe to add/remove without affecting the app.
