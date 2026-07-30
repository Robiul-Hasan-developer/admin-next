---
name: dashboard-page
description: Scaffold a new dashboard page (route) in this WowDash/Admina Next.js App Router project. Use when the user asks to add a new page, route, or dashboard variant under app/(dashboard). Follows the project's breadcrumb + Suspense + 12-column grid + colocated-components convention.
---

# Create a dashboard page

Follow the exact structure of existing pages such as
`app/(dashboard)/(homes)/crm/page.tsx`. Read a neighbouring page first and mirror it.

## Steps

1. **Location:** create `app/(dashboard)/<route>/page.tsx`. For a dashboard *variant*, place it under
   `app/(dashboard)/(homes)/<name>/`. Route groups `(…)` do not affect the URL.
2. **Colocated components:** put page-specific widgets in
   `app/(dashboard)/<route>/components/<kebab-name>.tsx` (plural `components`, kebab-case files —
   see `.claude/projects/conventions.md`).
3. **Page shell:** Server Component (no `"use client"`), default export, breadcrumb + grid + Suspense.
4. **Metadata:** `export const metadata` (don't forget `export`).

## Template

```tsx
import DashboardBreadcrumb from '@/components/layout/dashboard-breadcrumb';
import LoadingSkeleton from '@/components/loading-skeleton';
import type { Metadata } from "next";
import { Suspense } from 'react';
import ExampleCard from './components/example-card';

export const metadata: Metadata = {
  title: "<Page> | WowDash Admin Panel",
  description: "<one concise sentence>",
};

const ExamplePage = () => {
  return (
    <>
      <DashboardBreadcrumb title="<Heading>" text="<Breadcrumb label>" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
        <div className="lg:col-span-12 2xl:col-span-8">
          <Suspense fallback={<LoadingSkeleton />}>
            <ExampleCard />
          </Suspense>
        </div>
      </div>
    </>
  );
};

export default ExamplePage;
```

## Checklist

- [ ] Kept it a Server Component; only widgets that need interactivity/charts are `"use client"`.
- [ ] Every heavy/mock widget wrapped in `<Suspense fallback={<LoadingSkeleton />}>`.
- [ ] Grid spans copied from a sibling page; responsive across `sm/lg/2xl`.
- [ ] `export const metadata` present and exported.
- [ ] Added the route to the sidebar if it should be navigable (`components/sidebar-data.ts`).
- [ ] Verified in both light and dark themes.
