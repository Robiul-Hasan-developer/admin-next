---
name: code-review
description: Project-aware front-end code review for this WowDash/Admina Next.js + TypeScript + Tailwind v4 + shadcn project. Use when the user asks to review changes, a component, or a PR for convention, accessibility, performance, and correctness issues specific to this codebase.
---

# Project-aware code review

Review against **this project's** actual conventions (see `.claude/projects/`), not generic advice.
Report findings grouped by severity; cite `file:line`; suggest the minimal fix. Don't rewrite
working template code unasked.

## 1. Conventions (`.claude/projects/conventions.md`)

- Cross-folder imports use the `@/` alias (not deep relatives).
- New component files are **kebab-case**, default-export arrow functions; colocated in the right
  `components/` folder (plural).
- `"use client"` present **only** where interactivity/hooks/charts/context are used — flag
  needless client components (hurts performance).
- Props/data typed with local `interface`; mapped lists have stable `key`s.
- Zod schemas live in `lib/zod.ts` (not inlined).
- Page `metadata` is **exported** (`export const metadata`).

## 2. Styling & theming (`.claude/projects/ui-ux-guidelines.md`)

- Class names composed with `cn()` where conditional.
- Semantic tokens preferred over raw hex; **every color has a `dark:` counterpart**.
- Logical properties (`ps/pe`, `start/end`, `ms/me`) for RTL — flag `left/right` in new layout code.
- Reuses shadcn `components/ui/*` primitives instead of re-implementing; doesn't hand-edit generated
  primitives.

## 3. Accessibility (WCAG AA)

- Inputs have real labels (not placeholder-only); errors linked via `FormMessage`.
- Icon-only buttons/links have `aria-label`; nav uses `next/link`, actions use `<button>`.
- Contrast holds in **both** themes; info isn't conveyed by color alone.
- Focus rings intact; images have meaningful `alt` (or `alt=""` if decorative).

## 4. Performance

- Charts / heavy client widgets use `dynamic(..., { ssr: false })` and sit behind `<Suspense>` with
  `<LoadingSkeleton />`.
- Icons imported individually from `lucide-react`.
- `next/image` for images (remote hosts configured in `next.config.ts`).
- No obvious unnecessary re-renders / effects; server work stays in Server Components.

## 5. Correctness & safety

- No secrets/credentials committed; `.env*` stays git-ignored.
- Server Actions start with `'use server'`; return typed result objects.
- Zod validation actually applied to user input.
- Flag (don't silently fix) the template-grade auth caveats in
  `.claude/projects/known-issues.md` (plaintext passwords, demo creds, `proxy.ts` verification) if
  the reviewed code depends on them.

## Output format

```
### Blocking
- path/file.tsx:42 — <issue> → <fix>
### Should-fix
- ...
### Nits
- ...
```
If nothing is wrong, say so plainly and note anything that was verified.
