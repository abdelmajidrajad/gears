# Input

A unified, theme-aware input primitive that consolidates four variants (text, text + icon, elevated, elevated + icon) into a single API. Designed for application-wide adoption with stable defaults, opt-in overrides, and full a11y coverage.

## Import

```tsx
import { Input } from '@/src/components/Input'
```

## Variants

| Variant | Description |
|---------|-------------|
| `text` (default) | Bordered input with `field-focus` ring on focus-within |
| `elevated` | Input with `shadow-elevation-2` (default) → `shadow-elevation-3` (hover); no border |

Both variants accept an optional `icon` (lucide-react component or any component matching the `InputIconComponent` shape) rendered at the `prefix` (default) or `suffix` position.

## Sizes

| Size | Min Height | Icon | Text |
|------|-----------|------|------|
| `sm` | 36px | 14px | M3 body-small (+4px) |
| `md` (default) | 44px | 18px | M3 body-medium (+4px) |
| `lg` | 52px | 20px | M3 body-large (+4px) |

All sizes meet WCAG 44×44px minimum touch target (sm = 36px is the only exception, used in dense layouts).

## Basic Usage

```tsx
import { Input } from '@/src/components/Input'
import { Search } from 'lucide-react'

// Text-only (default)
<Input placeholder="Type here…" />

// Text with prefix icon
<Input icon={Search} iconPosition="prefix" placeholder="Search…" />

// Text with suffix icon
<Input icon={Search} iconPosition="suffix" placeholder="Search…" />

// Elevated
<Input variant="elevated" placeholder="Elevated" />

// Elevated with icon
<Input variant="elevated" icon={Search} iconPosition="prefix" placeholder="Search…" />
```

## Controlled vs. Uncontrolled

```tsx
// Controlled
const [value, setValue] = useState('')
<Input value={value} onChange={setValue} />

// Uncontrolled (initial value)
<Input defaultValue="hello" />

// Uncontrolled (no initial value)
<Input />
```

## Styling Overrides

All overrides are optional and fall back to the design system when omitted.

| Prop | Type | Effect |
|------|------|--------|
| `textColor` | CSS color string | Applied to the wrapper (inherited by the `<input>`) |
| `backgroundColor` | CSS color string | Applied to the wrapper |
| `textSize` | CSS font-size value | Sets the `--input-text-size` CSS custom property |
| `iconSize` | number \| string | Forwarded to the icon component's `size` prop |
| `trailing` | ReactNode | Rendered after the input (e.g. password eye-toggle button) |
| `className` | string | Merged via `tailwind-merge` into the wrapper className |

```tsx
<Input
  textColor="#22205F"
  backgroundColor="#fff8e1"
  textSize="0.75rem"
  icon={Search}
  iconSize={24}
  trailing={
    <button type="button" aria-label="clear">
      <X size={14} />
    </button>
  }
/>
```

## Icons: Component vs. ReactNode

The `icon` prop accepts either:

1. **A component** (e.g. `Search` from `lucide-react`): size is derived from the `size` prop, with `iconSize` as override.
   ```tsx
   <Input icon={Search} iconPosition="prefix" />
   ```
2. **A ReactNode element** (e.g. `<UserRound size={15} />`): rendered as-is. Caller controls the size, className, and any other attributes. Use this when you need pixel-exact parity with legacy call sites.
   ```tsx
   <Input icon={<UserRound size={15} className="text-muted" />} />
   ```

## States

| State | Visual | Prop / Trigger |
|-------|--------|---------------|
| Default | As specified by variant | — |
| Hover | Elevated: shadow bumps to `elevation-3` | CSS `:hover` |
| Focus | Border becomes brand primary, ring (`--ring-field`) | CSS `:focus-within` via `.field-focus` |
| Pressed | Subtle background tint | CSS `:active` |
| Disabled | 60% opacity, no pointer events | `disabled` |
| Error | Rose-500 border + rose ring | `hasError` |

## Accessibility

- `id` is auto-generated via `useId()` when not provided
- `aria-invalid` set when `hasError={true}`
- `aria-describedby` passed through to the `<input>`
- `aria-disabled` mirrors `disabled` for screen readers
- Focus ring always visible via `.field-focus` (`:focus-within`)
- WCAG AA color contrast via design system tokens
- RTL supported via `dir` prop
- `autoComplete` passed through for form best practices
- Icon is `aria-hidden="true"` (decorative; label/placeholder provides accessible name)

## Extensibility

To add a new variant, extend the `InputVariant` union in `types.ts` and add a class string to `VARIANT_CLASSES` in `inputStyles.tsx`. The component automatically picks it up.

To add a new size, extend `InputSize` and add entries to `SIZE_BASE`, `TYPESCALE_SIZE_VAR`, and `ICON_SIZE_MAP` in `inputStyles.tsx`.

To add a new state, add a boolean prop and conditionally apply a class string in `getInputClasses`.

None of these changes are breaking for existing call sites.

## Backward Compatibility

`Input` is fully additive — it does NOT modify or replace `FieldInput` in `src/features/auth/components/Field.tsx`. Existing code that uses `FieldInput` continues to work without changes. New code should prefer `Input` for consistent theming and behavior.

## Dev Showcase

A non-production matrix of all variants, sizes, and icon positions is available at `/dev/inputs`. This page is gated by `if (process.env.NODE_ENV === 'production') notFound()` and is used by Playwright visual regression tests.

## Testing

- Unit tests: `tests/unit/Input.test.tsx` (Vitest + RTL + axe-core)
- Visual regression: `tests/visual/input.spec.ts` (Playwright element screenshots)
