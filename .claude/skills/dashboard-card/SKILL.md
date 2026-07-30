---
name: dashboard-card
description: Build a dashboard card/widget component for this WowDash/Admina project following the shadcn Card + typed-mock-data + lucide-icon pattern. Use when adding stat cards, list cards, or any dashboard widget. Mirrors app/(dashboard)/(homes)/crm/components/stats-card.tsx.
---

# Create a dashboard card / widget

Reference implementation: `app/(dashboard)/(homes)/crm/components/stats-card.tsx`.

## Rules

- Colocate in the page's `components/` folder; **kebab-case** filename; **default export** arrow fn.
- Add `"use client"` only if the card uses hooks, charts, or event handlers.
- Use the shadcn **`Card` / `CardContent`** primitives from `@/components/ui/card`, plus the custom
  **`.card`** utility class for the surface look.
- Declare **typed mock data** as a `const items: Item[] = [...]` and `.map()` with a stable `key`.
- Icons from `lucide-react`; for per-item icons, type as `LucideIcon` and alias before rendering.
- Use **semantic tokens** and always pair a `dark:` variant (see `.claude/projects/ui-ux-guidelines.md`).

## Template

```tsx
"use client";
import React from "react";
import { Users, LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface StatItem {
  id: string;
  title: string;
  value: string;
  change: string;
  changeColor: "success" | "danger";
  icon: LucideIcon;
}

const stats: StatItem[] = [
  { id: "users", title: "New Users", value: "15,000", change: "+200", changeColor: "success", icon: Users },
];

const ExampleCard = () => {
  return (
    <>
      {stats.map((item) => {
        const Icon = item.icon;
        const colorClass =
          item.changeColor === "success"
            ? "bg-green-100 dark:bg-green-600/25 text-green-600 dark:text-green-400"
            : "bg-red-100 dark:bg-red-600/25 text-red-600 dark:text-red-400";

        return (
          <Card
            key={item.id}
            className="card !px-4 !py-5 shadow-none rounded-lg !border border-gray-200 dark:border-neutral-600 h-full"
          >
            <CardContent className="p-0">
              <div className="flex items-center gap-2">
                <span className="w-[44px] h-[44px] bg-primary text-white flex justify-center items-center rounded-full">
                  <Icon className="w-6 h-6" />
                </span>
                <div>
                  <span className="text-sm font-medium text-neutral-600 dark:text-neutral-100">{item.title}</span>
                  <h6 className="font-semibold">{item.value}</h6>
                </div>
              </div>
              <p className="text-sm mt-2 text-neutral-600 dark:text-neutral-100">
                Increase by{" "}
                <span className={`px-1 py-px rounded font-medium text-sm ${colorClass}`}>{item.change}</span>{" "}
                this week
              </p>
            </CardContent>
          </Card>
        );
      })}
    </>
  );
};

export default ExampleCard;
```

## Checklist

- [ ] `.card` surface + shadcn `Card`/`CardContent` used.
- [ ] Data typed with a local `interface`; `key` on every mapped node.
- [ ] Success/danger (or any) color also conveyed by text/icon, not color alone (a11y).
- [ ] Dark variant present for every color; checked in both themes.
- [ ] For charts inside the card, use the `apex-chart` skill (dynamic import, `ssr:false`).
