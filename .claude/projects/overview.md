# Project Overview — WowDash (Admina) Admin Dashboard

> Source of truth for "what this project is". Derived directly from the codebase on 2026-07-23.
> If a fact here conflicts with the code, the code wins — update this file.

## What it is

A multipurpose **admin dashboard template**: ~20 pre-built dashboard variants (CRM, eCommerce,
Cryptocurrency, Analytics, LMS, NFT, Medical, Booking, Finance, Podcast, Real-estate, SaaS, etc.)
plus utility pages (Email, Chat, Calendar, Wallet, Marketplace, Profile, Users, Forms, Tables,
Component showcases). All data is **hard-coded mock data** inside components — there is no backend
or database (see [architecture.md](./architecture.md)).

`package.json` name: `wowdash-next-typescript-shadcn`. Deployed target (per `app/layout.tsx`
metadata): `wowdash-nextjs-typescript-shadcn-5fu5.vercel.app`.

## Tech stack (verified from package.json)

| Concern            | Choice                          | Version        |
| ------------------ | ------------------------------- | -------------- |
| Framework          | Next.js (App Router)            | `16.1.1`       |
| UI runtime         | React / React DOM               | `19.2.3`       |
| Language           | TypeScript (strict)             | `^5.8.3`       |
| Styling            | Tailwind CSS (v4, CSS-first)    | `^4`           |
| Component library  | shadcn/ui (new-york) + Radix UI | see below      |
| Icons              | lucide-react                    | `^0.488.0`     |
| Auth               | NextAuth (Auth.js)              | `5.0.0-beta.29`|
| Forms              | react-hook-form + zod           | `^7.56` / `^3.24` |
| Form resolvers     | @hookform/resolvers             | `^5.0.1`       |
| Charts             | ApexCharts + react-apexcharts   | `^4.7` / `^1.7`|
| Calendar           | FullCalendar                    | `^6.1.19`      |
| Maps               | react-simple-maps               | `^3.0.0`       |
| Carousel           | embla-carousel-react            | `^8.6.0`       |
| Date picker        | react-day-picker + date-fns     | `^9.13` / `^3.6` |
| Theming            | next-themes                     | `^0.4.6`       |
| Toasts             | react-hot-toast                 | `^2.5.2`       |
| Validation utils   | zod, uuid                       | `^3.24` / `^11.1` |

shadcn is configured in `components.json`: **style `new-york`, base color `neutral`, RSC on,
CSS variables on, icon library `lucide`**. Primitives live in `components/ui/`.

## Scripts

```bash
npm run dev     # next dev
npm run build   # next build
npm run start   # next start
npm run lint    # eslint .
```

There is **no test runner and no formatter** configured. Do not assume Jest/Vitest/Prettier exist.

## Environment

`.env.local` exists (git-ignored). Auth reads: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`,
`GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` (see `auth.ts`), plus NextAuth's own
`AUTH_SECRET`/`NEXTAUTH_*`. Never print secret values; never commit `.env*` (already git-ignored).

## Golden rules for working here

1. **Match the existing pattern in the neighbouring files** before introducing anything new.
2. This is a **template** — favour visual consistency and reusability over premature abstraction.
3. Don't add dependencies, test frameworks, or state libraries unless explicitly asked.
4. Mock data belongs **inside the component** (typed with a local `interface`) — that is the
   established pattern, not a smell to "fix".
5. See [conventions.md](./conventions.md) for naming/imports and
   [ui-ux-guidelines.md](./ui-ux-guidelines.md) for styling, theming, a11y, and charts.
