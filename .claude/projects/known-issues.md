# Known Issues, Inconsistencies & "Needs Verification"

> Factual observations from the codebase (2026-07-23). These are NOT auto-fixed — they are flagged
> so you don't mistake an inconsistency for a rule, and don't "fix" template behaviour unasked.
> Only change these when the user explicitly asks.

## Configuration duplication

- ~~**Two Next configs:** `next.config.ts` and `next.config.js` both exist.~~ **RESOLVED
  (2026-07-25):** the `/` → `/dashboard` `redirects()` from `next.config.js` was merged into
  `next.config.ts` and `next.config.js` was deleted. Previously only one file applied, silently
  dropping either the redirect or the `images.remotePatterns` allow-list. Now a single
  `next.config.ts` carries both.
- **Tailwind config duality:** styling is Tailwind **v4 CSS-first** via `@import "tailwindcss"` +
  `@theme inline` in `app/globals.css` (oklch tokens). A legacy **`tailwind.config.ts`** (v3-style,
  `darkMode: "class"`, `hsl(var(--...))` color mappings, `content` globs, `3xl` screen) also exists.
  The `hsl(var(--…))` mappings there don't match the oklch variables in `globals.css`, so that
  config's color section is effectively inert; its `screens.3xl` and `darkMode` may still matter. —
  *Treat `globals.css` as the real token source; verify before relying on `tailwind.config.ts`.*

## Routing / middleware

- **`proxy.ts` instead of `middleware.ts`:** matches Next.js 16's renamed middleware entrypoint. No
  `middleware.ts` is present. **CONFIRMED WORKING (2026-07-25):** the dev log shows a `proxy.ts`
  phase per request, and unauthenticated requests to `/dashboard` and `/crm` correctly `307`-redirect
  to `/auth/login`. Auth-gating is active.

## Intermittent build crash (Windows)

- `npm run build` can crash during the **"Running TypeScript"** step with Windows exit code
  `3221226505` (`0xC0000409`, STATUS_STACK_BUFFER_OVERRUN) even though `npx tsc --noEmit` passes.
  This is a native crash in **Next 16 / Turbopack's type-check worker thread**, typically from a
  stale/corrupted `.next` cache — not a real type error.
  **Fix:** delete `.next` and rebuild (`rm -rf .next && npm run build`). Observed to build cleanly
  afterward. If it recurs frequently, run type-checking via `tsc` in CI as the source of truth.

## Auth (template/demo-grade — not production)

- `utils/db.ts` is an **in-memory array** with a single user and **plaintext password comparison**.
  There is no real database and no password hashing. Safe for a template/demo only. If asked to make
  auth real: add a datasource + hashing (bcrypt/argon2) and stop comparing plaintext.
- `components/auth/login-form.tsx` ships **prefilled demo credentials** (`wowdash@gmail.com` /
  `Pa$$w0rd!`) as `defaultValues`. Fine for a demo; remove for any real deployment.

## Naming inconsistencies

- Filename casing is mixed: mostly **kebab-case**, some newer files **PascalCase**
  (`MarketplaceCard.tsx`, `WalletSidebar.tsx`, `TimeSeriesChart.tsx`, `LastStatisticsHourChart.tsx`,
  `MarketplaceDetailsCard.tsx`). Prefer kebab-case for new files (see conventions.md).
- `app/(dashboard)/(homes)/ecommerce/component/` uses the **singular** folder name; every other
  home uses plural `components/`.

## Metadata

- Several pages declare `const metadata` **without `export`** (e.g.
  `app/(dashboard)/(homes)/crm/page.tsx`, `app/(dashboard)/calendar/page.tsx`), so it is silently
  ignored by Next. Many other pages omit metadata entirely. Prefer `export const metadata` when
  editing a page.

## Copy-paste / stub bugs (template artifacts)

- `app/(dashboard)/calendar/page.tsx` renders `<DashboardBreadcrumb title="Chat" text="Chat" />` on
  the **Calendar** page — leftover from copy-paste. Fix the labels if you touch it.
- `app/(dashboard)/settings-notification/actions.ts` (`handleFirebaseSettings`) is a **no-op with a
  bug**: it writes label-expression statements (`firebaseSecretKey: formData.get(...)`) that
  evaluate and discard values instead of building an object. It persists nothing.
- Profile/settings server actions (`view-profile/.../handleProfileUpdate.ts`) read `formData` but
  don't save. These are intentional template stubs — implement only when asked.

## Hook filename casing

- `hooks/` mixes `use-mobile.ts` (kebab) with `useDirection.ts` / `useSidebarCollapsed.ts`
  (camelCase). Prefer kebab-case for new hooks.

## Tooling gaps

- **No tests** (no Jest/Vitest/Playwright) and **no Prettier**. Don't reference commands or configs
  that don't exist. If the user wants tests/formatting, propose adding them rather than assuming.
- Indentation/quote/semicolon style varies per file. Match the file being edited.

## How to use this file

When a task touches any area above, mention the relevant caveat to the user rather than silently
working around it — and keep this file updated as issues get resolved.
