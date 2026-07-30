# Architecture

> How the app is wired: routing, layouts, auth, and data flow. Paths are repo-relative.

## Directory map (top level)

```
app/                     # Next.js App Router (routes, layouts, pages)
components/              # Shared, reusable components
  ui/                   # shadcn/ui primitives (generated — avoid hand-editing)
  charts/               # ApexCharts wrappers (one file per chart)
  table/                # Reusable table components
  shared/               # Cross-cutting widgets (dropdowns, selects, lists, toggles)
  layout/               # header, footer, dashboard-breadcrumb
  slider/               # embla carousels
  theme-customizer/     # Runtime theme/layout/direction switcher
  auth/                 # Auth forms + their server actions (actions/)
  app-sidebar.tsx, nav-main.tsx, sidebar-data.ts   # Sidebar navigation
contexts/               # React context providers (LoadingContext, email-sidebar-context)
hooks/                  # use-mobile, etc.
lib/                    # utils.ts (cn), zod.ts (all schemas)
utils/                  # db.ts (MOCK in-memory user "database")
types/                  # Ambient d.ts + shared TS types
public/                 # Static assets (assets/images/...)
auth.ts                 # NextAuth config (handlers, signIn, signOut, auth)
proxy.ts                # Route protection (Next.js 16's renamed middleware)
```

## Routing (App Router + route groups)

Route groups organise files **without** adding URL segments:

- `app/(dashboard)/` — authenticated shell; provides the sidebar/header/footer layout.
  - `(homes)/` — the ~20 dashboard variants (`crm`, `ecommerce`, `cryptocurrency`, `analytics`,
    `lms`, `nft`, `medical`, `booking`, `finance`, … each with `page.tsx` + a colocated
    `components/` folder).
  - `(charts)/`, `(components)/` — showcase pages.
  - Feature routes: `calendar/`, `chat/`, `email/`, `email-details/`, `wallet/`, `marketplace/`,
    `marketdetails/`, `view-profile/`, `users-list/`, `users-grid/`, `form-validation/`,
    `settings-notification/`, `company/`, etc.
- `app/auth/` — unauthenticated pages (`login`, `register`, `forgot-password`, `create-password`)
  with their own `app/auth/layout.tsx`.
- `app/api/auth/[...nextauth]/route.ts` — re-exports NextAuth `handlers` (`GET`, `POST`).

### Layout hierarchy

1. `app/layout.tsx` (Server) — `<html>`/`<body>`, Inter font, global metadata, wraps children in
   `LoadingProvider` (`contexts/LoadingContext`).
2. `app/(dashboard)/layout.tsx` (Server) — calls `auth()`, reads the `sidebar_state` cookie for
   `defaultOpen`, wraps in `<SessionProvider>` and renders `app/client-root.tsx`. Has a try/catch
   fallback UI.
3. `app/client-root.tsx` (Client, `"use client"`) — composes `ThemeProvider` → `SidebarProvider`
   → `AppSidebar` + `Header` + page content + `Footer` + `ThemeCustomizer` + `<Toaster>`.

**Page anatomy** (see `app/(dashboard)/(homes)/crm/page.tsx` as the reference): a page renders
`<DashboardBreadcrumb title=… text=… />` then a `grid grid-cols-1 lg:grid-cols-12 gap-6` layout,
with each card wrapped in `<Suspense fallback={<LoadingSkeleton />}>`. See the `dashboard-page`
skill.

## Authentication & authorization

- **Config:** `auth.ts` exports `{ handlers, signIn, signOut, auth }` from `NextAuth({...})`.
  Providers: `Credentials` (validated with `loginSchema` from `lib/zod.ts`, looked up via
  `getUserFromDb`), `Google`, and `GitHub`.
- **Mock user store:** `utils/db.ts` holds a hard-coded `users` array and
  `getUserFromDb(email, password)`. Passwords are compared in **plaintext** — this is demo/template
  behaviour, NOT production-safe. Do not present it as secure; if asked to harden, introduce real
  hashing (e.g. bcrypt) and a real datasource.
- **Route protection:** `proxy.ts` exports `async function proxy(req)` — in Next.js 16 this is the
  renamed middleware entrypoint (formerly `middleware.ts`). It allows `publicRoutes`
  (`/auth/*`) and static/`/api` paths, otherwise redirects unauthenticated users to `/auth/login`.
  ✅ **Confirmed working** (2026-07-25): the dev log shows a `proxy.ts` phase per request and
  unauthenticated hits to `/dashboard`/`/crm` `307`-redirect to `/auth/login`.
- **Client auth actions:** server actions in `components/auth/actions/` (`login.ts`, `register.ts`,
  `logout.ts`, `forgot-password.ts`, `handleResetPassword.ts`) and `app/actions/index.ts`
  (`doSocialLogin`, `doLogout`). Forms call these + `signIn`/`signOut` from `next-auth/react`.

## Navigation (sidebar)

- **Data-driven:** `components/sidebar-data.ts` exports a `data.navMain` array. Each entry is either
  a collapsible group (`title`, `icon`, `items[]` where each sub-item has `title`, `url`, and a
  `circleColor` Tailwind class for its dot) or a flat link, or a `label` (renders a
  `SidebarGroupLabel`).
- **Render chain:** `components/app-sidebar.tsx` (`Sidebar collapsible="icon"`, hidden below `xl`) →
  `components/nav-main.tsx` builds the menu with shadcn `Sidebar*` + `Collapsible` primitives.
  Active state is derived from `usePathname()` (`pathname === url || startsWith(url)`); only one
  group opens at a time (local `openGroup` state).
- To make a new page navigable, **add it to `sidebar-data.ts`** (see the `dashboard-page` skill).

## Theming & layout runtime

- `components/theme-provider.tsx` thinly wraps `next-themes`. Dark mode = `class` strategy.
- `components/theme-customizer/` is a slide-over panel (floating gear button) with four controls:
  `light-dark-mode`, `theme-direction`, `color-customization`, `theme-layout`.
  - **Layout** (`hydrogen` | `helium` | `boron`) is written to `document.documentElement`'s
    `layout` attribute and **persisted in `localStorage["layout"]`**; styled via
    `html[layout="…"]` rules in `globals.css`.
  - **Direction** (`ltr`/`rtl`) is read from the `<html dir>` attribute via `hooks/useDirection.ts`.
- Custom hooks: `hooks/useDirection.ts`, `hooks/useSidebarCollapsed.ts` (MutationObserver on the
  sidebar's `data-state`), `hooks/use-mobile.ts`. ⚠️ Hook filenames mix camelCase and kebab-case.

## Error / loading / not-found boundaries

Standard App Router files are used: `app/error.tsx`, `app/loading.tsx`, `app/not-found.tsx`,
`app/(dashboard)/error.tsx`, and `app/auth/error.tsx`. Error boundaries are Client Components
(`"use client"`) that log via `console.error` and expose a `reset()` retry button. Mirror this
shape for any new route-level error UI.

## Data & state flow

- **No data layer.** Every widget defines its own typed mock array/objects inline. There is no
  fetching, caching, or global store.
- **Global UI state** via React Context only: `LoadingContext` (`useLoading()` → `{ loading,
  setLoading }`, used to gate form buttons) nests `EmailSidebarProvider`.
- **Theme/layout state** via `next-themes` (`class` strategy) + a custom `ThemeCustomizer` that sets
  `layout="helium|boron|hydrogen"` and `dir` attributes on `<html>` (styled in `app/globals.css`).
- **Forms:** react-hook-form + `zodResolver`, schemas centralised in `lib/zod.ts`. Some forms also
  wire a Server Action to the `<form action={…}>` alongside RHF's `onSubmit` (see
  `app/(dashboard)/form-validation/validate-form.tsx`).

## Build/config files

- `next.config.ts` — the single active config: `images.remotePatterns` (Google/GitHub avatars) +
  `redirects()` (`/` → `/dashboard`, permanent). The old duplicate `next.config.js` was merged in
  and removed on 2026-07-25.
- `tsconfig.json` — strict, `moduleResolution: bundler`, path alias `@/*` → repo root,
  `typeRoots` includes `./types`.
- `eslint.config.mjs` — flat config extending `eslint-config-next` core-web-vitals + typescript.
- `app/globals.css` — Tailwind v4 entry + design tokens + all custom CSS. `tailwind.config.ts`
  is a legacy v3-style file (see [ui-ux-guidelines.md](./ui-ux-guidelines.md)).
