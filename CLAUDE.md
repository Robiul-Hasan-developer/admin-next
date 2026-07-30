# CLAUDE.md — WowDash (Admina) Admin Dashboard

Project-aware guide for Claude Code. This file is the entry point; detailed docs live in
`.claude/projects/` and task recipes in `.claude/skills/`.

## Stack (one-liner)

Next.js **16.1.1** App Router · React **19.2.3** · TypeScript (strict) · Tailwind CSS **v4**
(CSS-first tokens in `app/globals.css`) · shadcn/ui (new-york) · NextAuth **v5 beta** · ApexCharts ·
react-hook-form + zod. No backend/tests/Prettier — mock data lives inside components.

## Commands

```bash
npm run dev     # develop
npm run build   # production build
npm run lint    # eslint
```

## Read these before non-trivial work (`.claude/projects/`)

- **overview.md** — what the app is, full stack + versions, golden rules.
- **architecture.md** — routing, route groups, layout chain, auth flow, data/state flow.
- **conventions.md** — naming, imports, component/form/action patterns, TS style.
- **ui-ux-guidelines.md** — design tokens, dark mode, responsive/RTL, a11y (WCAG), charts, perf.
- **known-issues.md** — real inconsistencies & "needs verification" (don't mistake them for rules).

## Task recipes (`.claude/skills/`)

Invoke the matching skill when doing these:

- **dashboard-page** — new route/page (breadcrumb + Suspense + 12-col grid).
- **dashboard-card** — stat/list card widget (shadcn Card + typed mock data).
- **apex-chart** — chart component (dynamic import, `ssr:false`, `ApexOptions`).
- **form-zod** — accessible form (react-hook-form + zod, schema in `lib/zod.ts`).
- **data-table** — table view (shadcn Table primitives).
- **code-review** — project-aware front-end review checklist.

## Hard rules

1. **Match the neighbouring file's pattern first.** This is a template — consistency > cleverness.
2. Don't add dependencies, test frameworks, or state libraries unless explicitly asked.
3. Don't hand-edit generated shadcn primitives in `components/ui/`; wrap them instead.
4. Every color needs a `dark:` variant; prefer semantic tokens over raw hex; use logical
   properties (`ps/pe`, `start/end`) for RTL.
5. Zod schemas go in `lib/zod.ts`; keep pages as Server Components; add `"use client"` only when needed.
6. Never commit or print `.env*` secrets. Auth is **template-grade** (plaintext mock users) — treat
   as demo, not production (see `known-issues.md`).
7. Don't "fix" template inconsistencies unless asked — flag them from `known-issues.md` instead.

> These docs were generated from a codebase analysis on 2026-07-23. If the code and a doc disagree,
> the code wins — update the doc.
