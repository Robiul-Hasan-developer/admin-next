---
name: form-zod
description: Build an accessible form in this WowDash/Admina project using react-hook-form + zod + shadcn Form primitives, with schemas centralized in lib/zod.ts. Use when adding or editing any form (login, settings, create/edit). Mirrors components/auth/login-form.tsx.
---

# Create a form (react-hook-form + zod + shadcn)

Reference: `components/auth/login-form.tsx` (preferred, accessible) and
`app/(dashboard)/form-validation/validate-form.tsx` (plain `register()` variant).

## Rules

1. **Schema goes in `lib/zod.ts`** — add/extend there, reuse `emailField`/`passwordField` bases,
   and export the inferred type. Never inline a schema in the component.
   ```ts
   export const exampleSchema = z.object({ email: emailField, name: z.string().min(2) });
   export type ExampleSchemaType = z.infer<typeof exampleSchema>;
   ```
2. **Client component**, `useForm` with `zodResolver`.
3. Prefer the **shadcn `<Form>` / `FormField`** primitives (accessible labels + `FormMessage`
   error output) over manual error `<p>` tags.
4. Feedback via **`react-hot-toast`**; gate the submit button with `useLoading()` and/or
   `useTransition` (matches the codebase).
5. If a Server Action is involved, colocate it in an `actions/` folder with `'use server'` and wire
   it as needed (see `.claude/projects/architecture.md`).

## Template

```tsx
'use client'

import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { exampleSchema } from '@/lib/zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { z } from 'zod'

const ExampleForm = () => {
  const form = useForm<z.infer<typeof exampleSchema>>({
    resolver: zodResolver(exampleSchema),
    defaultValues: { email: '', name: '' },
  })

  const onSubmit = (values: z.infer<typeof exampleSchema>) => {
    // call a server action here if needed
    toast.success('Saved!')
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="Email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">Submit</Button>
      </form>
    </Form>
  )
}

export default ExampleForm
```

## Accessibility checklist (WCAG)

- [ ] Every field has a real label (`FormLabel` or `<Label htmlFor>`); avoid placeholder-only inputs.
- [ ] Errors are surfaced via `FormMessage` (linked to the input) and readable in both themes.
- [ ] Submit button disabled while pending; loading state visible.
- [ ] Schema lives in `lib/zod.ts` with an exported inferred type.
- [ ] Icon-only buttons (e.g. show/hide password) have `aria-label`.
