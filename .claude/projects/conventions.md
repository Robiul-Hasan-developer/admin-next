# Coding Conventions

> Observed, not prescribed from outside. When adding code, mirror the dominant pattern below.
> Where the codebase is inconsistent, the **preferred** choice is called out explicitly.

## Files & folders

- **Colocation:** page-specific components live in a `components/` folder next to the `page.tsx`
  that uses them (e.g. `app/(dashboard)/(homes)/crm/components/stats-card.tsx`). Truly shared
  components live under the top-level `components/`.
- **Filenames:** the dominant convention is **kebab-case** (`stats-card.tsx`,
  `dashboard-breadcrumb.tsx`, `card-small-chart.tsx`). Newer additions use **PascalCase**
  (`MarketplaceCard.tsx`, `WalletSidebar.tsx`, `TimeSeriesChart.tsx`). This is an inconsistency —
  **prefer kebab-case for new files** to match the majority, unless you are extending a
  PascalCase feature folder (e.g. `wallet/`, `marketplace/`), in which case match its neighbours.
- ⚠️ `app/(dashboard)/(homes)/dashboard/component/` is **singular** (`component`) — every other
  home uses plural `components/`. Don't copy the singular; use `components/` for new folders.

## Components

- **Function style:** arrow-function components with a **default export**:
  ```tsx
  const StatsCard = () => { /* ... */ };
  export default StatsCard;
  ```
- **`"use client"`** only where the component needs interactivity, hooks, browser APIs, charts, or
  context. Pages and pure-layout components stay Server Components.
- **Props:** typed with a local `interface` (e.g. `interface StatItem {...}`, `interface
  ChartColorType { chartColor: string }`). Use `interface` for object/prop shapes.
- **Mock data:** declared as a typed `const arr: Thing[] = [...]` at the top of the component file,
  then `.map()`ed in JSX with a stable `key` (usually `item.id`).
- **Icons:** import named icons from `lucide-react`. To render a dynamic icon, alias it
  (`const Icon = item.icon;` then `<Icon className="w-6 h-6" />`); the type is `LucideIcon`.

## Imports

- **Always use the `@/` alias** (maps to repo root) for cross-folder imports, e.g.
  `import { Card, CardContent } from "@/components/ui/card"`. Relative imports are used only for
  same-folder siblings (`./actions/login`, `./social-login`).
- Static images are imported as modules and typed `StaticImageData`
  (`import UserList1 from "@/public/assets/images/user-list/user-list1.png"`), rendered with
  `next/image`.

## TypeScript

- `strict: true`. Prefer explicit types on data structures and props; inference is fine for locals.
- Union string literals for enums-in-practice (`status: "Active" | "Inactive"`,
  `changeColor: "success" | "danger"`).
- Shared/ambient types live in `types/` (`static-image.ts`, `react-simple-maps.d.ts`).

## Forms & validation

- **All zod schemas live in `lib/zod.ts`** and are exported (`loginSchema`, `registerSchema`,
  `forgotPasswordSchema`, `createPasswordSchema`, `formSchema`). Add new schemas there, reuse the
  shared `emailField` / `passwordField` bases; export inferred types
  (`export type FormSchemaType = z.infer<typeof formSchema>`).
- Two form patterns coexist:
  1. **shadcn `<Form>` + `FormField`** (see `components/auth/login-form.tsx`) — preferred for new
     forms; gives accessible labels/messages via `FormMessage`.
  2. **Plain `register()` + manual `<Label>`/error `<p>`** (see `form-validation/validate-form.tsx`).
- Feedback via `react-hot-toast` (`toast.success`/`toast.error`). Loading state via `useLoading()`
  and/or `useTransition`.

## Server Actions

- File starts with `'use server'`. Colocated in an `actions/` folder next to the feature, or in
  `app/actions/index.ts` for auth. Signature typically `(formData: FormData)` returning a plain
  object `{ error } | { success }` (see `components/auth/actions/login.ts`).
- ⚠️ Several feature actions are **stubs** — they read `formData` but don't persist anything (e.g.
  `view-profile/.../handleProfileUpdate.ts`, `settings-notification/actions.ts`). That's expected in
  a template with no backend; wire real logic only when asked (see known-issues.md).

## Hooks

- Custom hooks live in `hooks/`. Naming is **inconsistent** (`use-mobile.ts` kebab vs
  `useDirection.ts` / `useSidebarCollapsed.ts` camelCase). Client-only (`"use client"`), named
  exports. Prefer kebab-case for new hook files to match Next/shadcn conventions, but match a
  feature's existing style if extending one.

## Contexts

- Providers in `contexts/` use `createContext` + a `useX()` accessor that **throws** if used outside
  its provider (see `LoadingContext`, `email-sidebar-context`). Follow that guard pattern. Providers
  are composed in `app/layout.tsx` (`LoadingProvider` → `EmailSidebarProvider`).

## Error / loading / not-found

- Use App Router special files. Route error UIs are `"use client"`, accept `{ error, reset }`,
  log via `console.error`, and render a retry button (see `app/(dashboard)/error.tsx`).

## Metadata (SEO)

- Pages export `export const metadata: Metadata = {...}` (title/description). The `metadataBase`
  and OpenGraph/Twitter defaults live in `app/layout.tsx`.
- ⚠️ Some pages declare `const metadata` **without `export`** (e.g. `crm/page.tsx`) so Next never
  picks it up, and many pages omit metadata entirely. When touching a page, prefer exporting it.

## Formatting

- Indentation is **inconsistent** across files (2 and 4 spaces both appear). There is no Prettier
  config — **match the file you are editing**, don't reformat unrelated lines.
- Semicolons and quote style also vary per file; follow the local file.
