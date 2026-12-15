---
title: Data Flow & Fetching
tags: [gheras/architecture, data]
project: gheras-academy
updated: 2026-11-15
sources: ["src/features/**/data/**", "src/features/**/services/**", "src/features/programs/lib/thumbnails.ts"]
---

# Data Flow & Fetching

**There is no network backend.** One `fetch()` call exists in the entire codebase.
All product data is static typed mock modules consumed through lookup functions.

## Layers

```
src/app route shells (server)
   └─ lookup modules (server-safe, sync)          ← programs, eshop, profile
      └─ 'use client' feature pages
         └─ hooks (useState/useReducer/React Query)
            └─ mock stores (localStorage-backed)  ← auth, profile wishlist, cart
```

## Server-safe lookup modules (used by routes & `generateStaticParams`)

- `src/features/programs/data/lookup.ts` — `getProgramBySlug`, `getProgramDetails`, `getCoursesByProgram(programId)`, `getCourseBySlugs` (accepts slug **or** numeric id), `getLessonsByCourse`, `getPlayableLessons`, `getLessonById`, `getCourseTotalDuration`, `formatDuration`, `formatDurationLong`. Backed by `data/{programs,courses,lessons,categories,programDetails}.ts`.
- `src/features/eshop/data/lookup.ts` — `getProductById`, `getRelatedProducts(productId, limit = 4)`, `getReviewsByProduct`, `getAverageRating`. Backed by `data/{products,reviews,mockOrders}.ts`.
- `src/features/profile/data/mockProfile.ts` — `fetchProfile(variant, fail)` (async, simulates latency/failure), wishlist overrides in localStorage `mock.profile.v1`.

## Service stub (future API seam)

`src/features/eshop/services/eshopApi.ts`:
`fetchProducts()`, `fetchProductById(id)`, `fetchReviewsByProduct(productId)`, `fetchOrders()` — all `Promise.resolve(MOCK_…)`;
`submitOrderRequest()` — **throws** `'Order submission API not implemented'` (`TODO(api): POST /orders`).

## React Query (only usage in app)

- Provider: `src/features/programs/components/ThumbnailProvider.tsx` — creates `QueryClient` in `useState` initializer with `staleTime: Infinity`, `gcTime: 30 * 60 * 1000`, `retry: false`, `refetchOnWindowFocus: false`.
- Query: `src/features/programs/hooks/useLessonThumbnail.ts` — `useLessonThumbnail(lesson, enabled)` → `queryKey: ['lesson-thumbnail', lesson?.id]`.
- No `useMutation`, no suspense queries, no hydration/prefetch anywhere.

## The one real `fetch()` — thumbnail pipeline

`src/features/programs/lib/thumbnails.ts` → `getLessonThumbnail(lesson): Promise<string>` (~260 lines):
YouTube posters via `fetch(remoteUrl, { mode: 'cors' })`; MP4/HLS via `<video crossOrigin>` + `<canvas>` frame capture. Cache: in-memory `Map` + Cache API bucket `gheras:thumbs:v1`.

## Mock stores & their localStorage keys

| Key | Feature | Written by |
| --- | --- | --- |
| `mock.users.v1` | auth users | `auth/data/mockData.ts` |
| `mock.session.v1` | current session | `LoginPage`; read by `landing/hooks/useAuthState`, `useCurrentUser` |
| `mock.profile.v1` | profile data | `profile/data/mockProfile.ts` |
| `gheras_cart` / `gheras_wishlist` | eshop | `eshop/context/EshopContext.tsx` |
| `gheras_theme` / `gheras_gender` | theme | `src/features/theme/*` |
| `gheras:watch:<lessonId>` | lesson progress | `programs/hooks/useLessonProgress.ts` (throttled 1500 ms) |
| `gheras:thumbs:v1` | thumbnail cache | `programs/lib/thumbnails.ts` |

> [!warning] `'use client'` pages must guard all `localStorage` access (SSR). Follow existing patterns — `useSyncExternalStore` with `getServerSnapshot` in theme/auth hooks, hydration flags in `EshopContext`. See [[State Management]].

Related: [[00 Home]] · [[Routing Map]] · [[State Management]] · [[Auth & Mock Backend]]
