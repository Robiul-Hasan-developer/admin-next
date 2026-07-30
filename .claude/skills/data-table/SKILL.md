---
name: data-table
description: Build a data table component in this WowDash/Admina project using the shadcn Table primitives, typed row data, next/image avatars, and lucide action icons. Use when adding any list/table view. Mirrors components/table/users-list-table.tsx.
---

# Create a data table

Reference: `components/table/users-list-table.tsx` (and ~40 sibling tables in `components/table/`).

## Rules

- Use the shadcn **`Table` family** from `@/components/ui/table`
  (`Table, TableHeader, TableBody, TableRow, TableHead, TableCell`).
- Type each row with a local `interface`; declare typed mock data as `const rows: Row[] = [...]`.
- Avatars: import images as modules typed `StaticImageData`, render with `next/image`.
- Row actions: lucide icons (`Eye`, `Edit`, `Trash2`) inside shadcn `Button`s — give each an
  `aria-label` (icon-only).
- Status/badges: pair color with text (never color-only); include a `dark:` variant.
- Reusable table → `components/table/<kebab-name>.tsx`; page-specific → the page's `components/`.

## Template

```tsx
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Edit, Eye, Trash2 } from "lucide-react";

interface Row {
  id: string;
  name: string;
  email: string;
  status: "Active" | "Inactive";
}

const rows: Row[] = [
  { id: "1", name: "Kathryn Murphy", email: "osgoodwy@gmail.com", status: "Active" },
];

const ExampleTable = () => {
  return (
    <div className="card overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-center">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id}>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.email}</TableCell>
              <TableCell>
                <span className={`px-2 py-1 rounded text-sm font-medium ${
                  row.status === "Active"
                    ? "bg-green-100 dark:bg-green-600/25 text-green-600 dark:text-green-400"
                    : "bg-red-100 dark:bg-red-600/25 text-red-600 dark:text-red-400"
                }`}>
                  {row.status}
                </span>
              </TableCell>
              <TableCell>
                <div className="flex items-center justify-center gap-2">
                  <Button size="icon" variant="ghost" aria-label="View"><Eye className="w-4 h-4" /></Button>
                  <Button size="icon" variant="ghost" aria-label="Edit"><Edit className="w-4 h-4" /></Button>
                  <Button size="icon" variant="ghost" aria-label="Delete"><Trash2 className="w-4 h-4" /></Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ExampleTable;
```

## Checklist

- [ ] shadcn `Table` primitives used; wrapper is horizontally scrollable (`overflow-x-auto`) so it
      never breaks the page layout on mobile.
- [ ] Rows typed; stable `key` per row.
- [ ] Icon-only action buttons have `aria-label`.
- [ ] Status conveyed by text + color, with dark variants; checked in both themes.
