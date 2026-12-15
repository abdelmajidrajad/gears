---
title: Helpers
tags: [gheras/agent, helpers]
project: gheras-academy
updated: 2026-11-15
sources: ["src/components/**", "src/features/**", "src/utils", "src/types"]
---

# 🧰 Helpers — reuse before you reinvent

Every utility/shared piece an agent is expected to leverage. Import paths are real.

## Class merging
```ts
import { cn } from "@/src/components/Button"   // or "@/src/components/Input" (duplicated, identical)
cn("px-4", cond && "bg-accent-green")          // clsx + tailwind-merge
```
No `src/lib/cn.ts` exists — use the barrel export; if consolidating, that's a separate refactor task ([[Known Constraints & Tech Debt]] #8).

## UI kit
```tsx
import { Button, ButtonLink } from "@/src/components/Button"
import { Input } from "@/src/components/Input"
import { PageHero } from "@/src/components/PageHero/PageHero"  // no barrel!
```
- Buttons: `variant='text'|'elevated'`, `tone='primary'|'neutral'|'inverse'`, `size='sm'|'md'|'lg'`, `icon` (Lucide component), `iconPosition='start'|'end'`, `fullWidth`, `aria-label` **required for icon-only**.
- Inputs: string-based `onChange(value)`, `iconPosition='prefix'|'suffix'`, `trailing`, `hasError`, `inputRef`.
- Hero banner for content pages: `eyebrow`, `title`, `titleSize`, `stats`, `identityChips`, `showDotGrid`.
- Reference matrices: `/dev/buttons`, `/dev/inputs` (dev only) — copy patterns from there.

## Text & digits
```ts
import { toWesternDigits, onlyDigits, stripToNational } from "@/src/utils/digits"
```
Mandatory for any user input that may contain Arabic-Indic digits (`٠-٩`, `۰-۹`) before validation/storage.

## Validation
```ts
import { loginSchema, registerSchema, forgotPasswordSchema } from "@/src/features/auth/schema"
import { evaluatePassword } from "@/src/features/auth/logic/passwordStrength"
import { contactSchema } from "@/src/features/contact/schema"
```
Zod (phantom dep — [[Tech Stack]]). Password acceptance = `evaluatePassword(pw).accepted`.

## Phone & countries
```ts
import { usePhoneInput } from "@/src/features/auth/hooks/usePhoneInput"
import { COUNTRIES, flagUrl, phoneMaxLength, validatePhoneForDial } from "@/src/features/auth/data/authOptions"
```

## Data lookups (server-safe)
```ts
import { getProgramBySlug, getCourseBySlugs, getLessonsByCourse, formatDuration } from "@/src/features/programs/data/lookup"
import { getProductById, getRelatedProducts, getAverageRating } from "@/src/features/eshop/data/lookup"
import { fetchProfile } from "@/src/features/profile/data/mockProfile"
```

## Formatting (Arabic locale)
```ts
import { formatPrice, formatDateAr, SHIPPING_FEE, FREE_SHIPPING_THRESHOLD } from "@/src/features/eshop/lib/format"
import { formatNumber, formatPercent, formatLongDate, formatMonthYear } from "@/src/features/profile/utils/format"
import { relativeTime } from "@/src/features/profile/utils/relativeTime"
import { getInitials, displayName } from "@/src/features/profile/utils/initials"
```

## Hooks worth reusing
```ts
import { useMediaQuery } from "@/src/features/landing/hooks/useMediaQuery"
import { usePrefersReducedMotion } from "@/src/features/landing/hooks/usePrefersReducedMotion"
import { useReveal } from "@/src/features/landing/hooks/useReveal"          // scroll-reveal
import { useScrollThreshold } from "@/src/features/landing/hooks/useScrollThreshold"
import { useThemeMode } from "@/src/features/theme/useThemeMode"            // not useTheme
import { useGenderMode } from "@/src/features/theme/useGenderMode"
import { onStorageWrite } from "@/src/lib/storageEvents"                    // same-tab localStorage bus
import { useEshop } from "@/src/features/eshop/context/EshopContext"        // inside provider only
```

## Labels pattern
Centralized Arabic strings: `src/features/profile/labels.ts`, `src/features/programs/labels.ts`. Follow this for new page copy instead of scattering inline strings (landing/contact still inline — don't retro-change without a task).

## Types
```ts
import type { User, UserProfile } from "@/src/types/user"
import type { LucideIcon } from "lucide-react"   // for icon-typed props
```

> [!tip] Dead helpers — do **not** adopt: `Title`/`Text` in `src/components/typography.tsx` (no consumers), `useTheme` (superseded by `useThemeMode`), `mockData.phoneExists/telegramExists`.

Related: [[00 Home]] · [[Skills]] · [[Rules]] · [[Custom Hooks & Lib]]
