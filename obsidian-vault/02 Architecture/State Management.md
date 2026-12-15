---
title: State Management
tags: [gheras/architecture, state]
project: gheras-academy
updated: 2026-11-15
sources: ["src/lib/storageEvents.ts", "src/features/**/context/**", "src/features/**/hooks/**"]
---

# State Management

No external state library (no zustand/redux/jotai). Toolset: React Context +
`useReducer`, `useState`, `useSyncExternalStore`, and one feature-scoped React Query.

## Contexts

### `EshopContext` — `src/features/eshop/context/EshopContext.tsx`
`EshopProvider` uses `useReducer` with actions `HYDRATE | CART_ADD | CART_REMOVE | CART_UPDATE_QTY | CART_CLEAR | WISHLIST_TOGGLE`. Persists to `localStorage` `gheras_cart` / `gheras_wishlist`. Exposes: `cart, wishlist, cartCount, cartTotal, addToCart, removeFromCart, updateQty, clearCart, toggleWishlist, isInWishlist, isInCart`. Hook `useEshop()` throws `'useEshop must be used within an EshopProvider'`.

> [!warning] Hydration race guard (from file comment): persist only **after** hydration — otherwise the initial empty state overwrites the stored cart (race amplified by StrictMode double-mount). Preserve this when touching the provider.

Mounted in **two places**: `src/app/shop/layout.tsx` and `src/features/profile/pages/ProfilePage.tsx:229–236` (orders tab) — known desync debt ([[Known Constraints & Tech Debt]] #6).

### `CartDrawerContext` — `src/features/eshop/context/CartDrawerContext.tsx`
`isOpen/open/close/toggle`; hook `useCartDrawer()` throws outside provider.

### `ThumbnailProvider` — `src/features/programs/components/ThumbnailProvider.tsx`
Feature-local `QueryClientProvider` — see [[Data Flow & Fetching]].

## External-store pattern (`useSyncExternalStore`)

- `theme/useThemeMode.ts` — `dark` boolean: `MutationObserver` on `<html>` class + `matchMedia` + storage events → see [[Theming Pipeline]]
- `theme/useGenderMode.ts` — `'female' | 'male'`, same mechanism
- `landing/hooks/useAuthState.ts` / `useCurrentUser.ts` — read `mock.session.v1`

## Same-tab localStorage bus — `src/lib/storageEvents.ts`

`onStorageWrite(listener): () => void` — patches `Storage.prototype.setItem` **once** (module-level idempotent flag), fans `key` to a listener `Set`; listener errors are isolated; unsubscribe only removes from the set. Consumers: `useCurrentUser`, `useThemeMode`, `useGenderMode`.

> [!info] File rationale: patching per-subscriber breaks surviving subscribers when the first one cleans up. Never restore the original `setItem` on unsubscribe.

## Local state patterns worth copying

- `profile/hooks/useProfileData.ts` — hand-rolled async status machine (`'loading' | 'ready' | 'error'`), `reloadKey` retry counter, cancellation flag, optimistic wishlist removal **with rollback**.
- `eshop/hooks/useProducts.ts` — `useMemo` filter/sort over `MOCK_PRODUCTS` (`ProductFilters`, `DEFAULT_FILTERS`).
- `eshop/hooks/useOrders.ts` — `useState(MOCK_ORDERS)`; `submitOrder` prepends.
- `programs/hooks/useLessonProgress.ts` — throttled (1500 ms) localStorage writes under `gheras:watch:<lessonId>`.

Related: [[00 Home]] · [[Data Flow & Fetching]] · [[Custom Hooks & Lib]] · [[Theming Pipeline]]
