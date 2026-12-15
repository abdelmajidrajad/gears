---
title: Custom Hooks & Lib
tags: [gheras/components, hooks, helpers]
project: gheras-academy
updated: 2026-11-15
sources: ["src/features/**/hooks/**", "src/lib/storageEvents.ts", "src/utils/digits.ts", "src/types/user.ts"]
---

# Custom Hooks & Shared Lib

Full hook inventory. Import prefix: `@/src/features/...` / `@/src/lib/...` / `@/src/utils/...`.

## Reusable (candidate for reuse in new work)

| Hook | Path | Signature → returns |
| --- | --- | --- |
| `usePhoneInput` | `auth/hooks/usePhoneInput.ts` | `(initialCountry = '+962')` → `{ country, setCountry, phone, setPhone, phoneTouched, setPhoneTouched, handleCountryChange, handlePhoneChange, phoneCheck, phoneErrorText, expectedPhoneLength, phoneValid, reset }` |
| `useMediaQuery` | `landing/hooks/useMediaQuery.ts` | `(query: string) → boolean` |
| `usePrefersReducedMotion` | `landing/hooks/usePrefersReducedMotion.ts` | `() → boolean` |
| `useReveal` | `landing/hooks/useReveal.ts` | `({ threshold = 0.15, once = true, rootMargin = '0px 0px -10% 0px' })` → `{ ref, revealed }` (IntersectionObserver scroll-reveal) |
| `useScrollThreshold` | `landing/hooks/useScrollThreshold.ts` | `(threshold = 40) → boolean` |
| `useThemeMode` | `theme/useThemeMode.ts` | `() → { dark, setDark }` — preferred variant (observes same-tab writes) |
| `useGenderMode` | `theme/useGenderMode.ts` | `() → { gender: 'female'\|'male', setGender, toggleGender }` |
| `useTheme` | `theme/useTheme.ts` | `() → { dark, toggle, setDark, followSystem }` — ⚠️ duplicate store of `useThemeMode` |
| `useEshop` | `eshop/context/EshopContext.tsx` | cart/wishlist API (throws outside provider) |
| `useCartDrawer` | `eshop/context/CartDrawerContext.tsx` | drawer open/close |
| `useLessonThumbnail` | `programs/hooks/useLessonThumbnail.ts` | `(lesson: Lesson \| null, enabled) → useQuery result` |
| `useLessonProgress` | `programs/hooks/useLessonProgress.ts` | `(lessonId: string \| null)` → throttled progress persistence |
| `useProfileData` | `profile/hooks/useProfileData.ts` | `(variant, fail)` → status machine `{ status: 'loading'\|'ready'\|'error', data, … }` |
| `useActiveSection` | `privacy/hooks/useActiveSection.ts` | `(ids: string[])` → active TOC section |
| `useAuthState` / `useCurrentUser` | `landing/hooks/` | session readers over `mock.session.v1` |

`landing/hooks/useCountDown.tsx` exports a **component** `CountdownTimer` (`target`, `className`, `compact`, `daysHoursOnly` props) despite living in `hooks/`.

## `src/lib/storageEvents.ts` (whole lib dir)

```ts
export function onStorageWrite(listener: (key: string) => void): () => void
```
Same-tab write bus (patches `Storage.prototype.setItem` once, idempotent). Use it whenever a hook must react to localStorage writes that happen in the same tab. Details: [[State Management]].

## `src/utils/digits.ts` (whole utils dir)

```ts
export function toWesternDigits(input: string): string // '٠١٢٣٤٥٦٧٨٩' → '0123456789'; Persian '۰..۹' too
export function onlyDigits(input: string): string       // westernize + strip non-digits
export function stripToNational(raw: string, dial: string): string
// stripToNational('+962791234567', '+962') → '791234567'
// stripToNational('00962791234567', '+962') → '791234567'
```
Consumers: `PhoneInput`, `OtpInput`, `authOptions`. Any user input that may contain Arabic-Indic digits **must** go through these before validation.

## `src/types/user.ts` (global types)

`Gender`, `EducationLevel`, `Participation`, `HowKnewSource`, `UserCore`, `UserProfile extends UserCore`, `User extends UserProfile` (adds `registrationDate`, `lastSignIn?`). Used by auth mock + profile.

Related: [[00 Home]] · [[Shared Components]] · [[Helpers]] · [[State Management]]
