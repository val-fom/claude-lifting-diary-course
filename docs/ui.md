# UI Coding Standards

This document outlines the strict UI coding standards for this project. **All contributors must adhere to these guidelines without exception.**

---

## UI Component Framework

### shadcn/ui Components - MANDATORY

**ONLY shadcn/ui components SHALL be used for ALL UI elements in this project.**

- ✅ **ALLOWED**: shadcn/ui components from the official component library
- ❌ **FORBIDDEN**: Custom UI components of any kind
- ❌ **FORBIDDEN**: Third-party UI libraries (e.g., Material-UI, Chakra UI, Ant Design, etc.)
- ❌ **FORBIDDEN**: Hand-rolled custom buttons, inputs, modals, or any other UI primitives

### Component Installation

When a new UI component is needed:

```bash
npx shadcn@latest add [component-name]
```

### Component Usage

All UI components must be imported from the shadcn components directory:

```typescript
// ✅ CORRECT
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

// ❌ WRONG - Custom components
import { CustomButton } from "@/components/custom-button"
import { MyInput } from "@/components/my-input"
```

### Styling shadcn Components

- shadcn components can be styled using Tailwind CSS utility classes
- Use the `className` prop to add additional styles
- Variants should be used when available (e.g., `variant="outline"`, `size="lg"`)

```typescript
// ✅ CORRECT - Using shadcn with Tailwind utilities
<Button variant="outline" className="mt-4 w-full">
  Submit
</Button>

// ❌ WRONG - Creating custom styled components
const StyledButton = styled(Button)`
  margin-top: 1rem;
`
```

---

## Date Formatting

### Library: date-fns

**ALL date formatting must be done using the `date-fns` library.**

### Required Format

Dates throughout the application must follow this exact format:

```
1st Sep 2025
2nd Aug 2025
3rd Jan 2025
4th Jun 2024
11th Dec 2024
21st Mar 2025
22nd Apr 2025
23rd Jul 2025
```

**Format Pattern**: `do MMM yyyy`

- `do` - Day of month with ordinal suffix (1st, 2nd, 3rd, 4th, etc.)
- `MMM` - Abbreviated month name (Jan, Feb, Mar, etc.)
- `yyyy` - Full year (2024, 2025, etc.)

### Implementation

```typescript
import { format } from "date-fns"

// ✅ CORRECT
const formattedDate = format(new Date(), "do MMM yyyy")
// Output: "1st Sep 2025"

// ❌ WRONG - Incorrect format
const wrongFormat = format(new Date(), "MM/dd/yyyy")
// Output: "09/01/2025"

// ❌ WRONG - Using native Date methods
const wrongNative = new Date().toLocaleDateString()
```

### Usage Examples

```typescript
// Displaying workout date
<p className="text-sm text-muted-foreground">
  {format(workout.date, "do MMM yyyy")}
</p>

// Table cell with date
<TableCell>
  {format(exercise.performedAt, "do MMM yyyy")}
</TableCell>

// Card header with date
<CardHeader>
  <CardTitle>{format(session.startDate, "do MMM yyyy")}</CardTitle>
</CardHeader>
```

---

## Enforcement

**These standards are non-negotiable.** Code reviews will reject any PRs that:

1. Introduce custom UI components
2. Use UI libraries other than shadcn/ui
3. Use date formatting that doesn't match the specified format
4. Use libraries other than date-fns for date formatting

---

## Questions?

If a required UI pattern doesn't exist in shadcn/ui:

1. Check if it can be composed from existing shadcn components
2. Consult the team before proceeding
3. If absolutely necessary, request an exception with detailed justification

**Default answer: Use shadcn components. If it doesn't exist, compose it from existing shadcn primitives.**
