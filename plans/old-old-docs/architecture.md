# Architecture

How the code is organised, what runs on the server and what runs in the browser, and the
conventions a change is expected to follow.

---

## 1. The shape of the application

```
src/
├── app/        Route tree — thin: a route file, its metadata, and a feature page import
├── features/   The product. One directory per domain; UI + data + logic live together
├── components/ The shared primitive layer (Button, Input, PageHero, typography)
├── lib/        Cross-cutting copy and browser plumbing (academy identity, social URLs, storage events)
├── types/      Global types (User)
├── utils/      Global utilities (digits)
└── public/     Images imported as modules (not a Next `public/` directory)
```

**The rule that explains the whole codebase:** `src/app/` is a routing shell.
`src/features/` owns the behaviour. `src/components/` owns the reusable visual language.
Nothing in `src/features/` imports from `src/app/`, and no feature imports another
feature's internals — the only cross-feature imports are *types* (for example
`src/features/programs/types/index.ts:1` imports `CourseIcon` from the landing schema).

---

## 2. Runtime model

The site is a **Next.js 16 App Router** application with **no server layer of its own**.
There is no API route, no server action, no database and no middleware. Every route
either renders a React Server Component that immediately hands off to a client component,
or is a client component itself.

```mermaid
flowchart TD
    Browser[Browser] -->|HTTP| Next[Next.js 16 server]
    Next -->|RSC payload / HTML| Browser
    Browser -->|localStorage| LS[(Browser storage)]
    Browser -->|fetch| YouTube[i.ytimg.com / YouTube / media origins]
    Browser -->|mailto| Mail[Visitor's mail client]
    Next -->|compile-time only| Repo[(In-repo data modules)]
```

| Layer | Runs where | What it is |
|---|---|---|
| Route files (`src/app/**/page.tsx`) | Server (mostly) | Resolve params, throw `notFound()`, export metadata, wrap the feature page |
| Feature pages (`src/features/*/pages/*`) | **Client** | Every feature page imported by a route carries `'use client'` |
| Feature components | Client | Presentation and interaction |
| Data modules | **Both** | Plain TypeScript modules imported directly — they are compiled into the client bundle |
| `localStorage` | Browser | The de-facto database: session, cart, wishlist, theme, watch progress |
| `ThemeScript` | Browser, before paint | An inline script in `<head>` that applies the stored theme classes |

**Consequence:** there is nowhere to enforce an entitlement, hold a secure session,
rate-limit a form, set a security header or deliver an enquiry. The backend that would
do all of that is specified but not built — `SPEC-11` in
`plans/phase-3/TECHNICAL-SPEC.md`, `REQ-070`…`REQ-087` in
`plans/phase-1/REQUIREMENTS.md`.

---

## 3. The four layers

### 3.1 Route shell — `src/app/`

21 addresses. A route file does three things and nothing else: choose a component, declare
metadata, and handle the dynamic case.

```tsx
// src/app/programs/[programSlug]/page.tsx
export async function generateStaticParams() { … }          // 11 programme slugs
export async function generateMetadata({ params }) { … }     // title + description
export default async function Page({ params }) {
    const { programSlug } = await params
    const program = getProgramBySlug(programSlug)
    if (!program) notFound()
    return <ProgramDetailPage program={program} />
}
```

The full route table is in [routing.md](routing.md).

### 3.2 Feature layer — `src/features/`

Ten domains. Each owns its pages, components, data, hooks, schema and copy.

| Feature | Directory | Owns |
|---|---|---|
| Landing | `features/landing/` | The public home page, navigation, hero, metrics, vision, footer |
| Programmes | `features/programs/` | The catalogue, filters, programme detail, the watch page |
| Auth | `features/auth/` | Sign in, sign up, one-time code, password recovery, phone input, password strength |
| E-shop | `features/eshop/` | Catalogue, product page, cart, wishlist, checkout, orders |
| Profile | `features/profile/` | The student dashboard, its five tabs, the profile mock |
| Contact | `features/contact/` | Channels, the enquiry form, the map, community links |
| Privacy | `features/privacy/` | The privacy policy document and its table of contents |
| About | `features/about/` | The academy story page |
| Supervisor | `features/supervisor/` | The general supervisor's page |
| Theme | `features/theme/` | The two theme axes, their toggles and the pre-paint script |

A feature directory is not required to have every sub-directory. The two that are
consistent across features are `pages/` and `components/`; `data/`, `hooks/`, `schema/`,
`config/`, `logic/`, `lib/`, `types/` and `utils/` appear where the domain needs them.

**Only `features/theme/` has a barrel** (`index.ts`). Every other feature is imported
by its concrete path.

### 3.3 Shared component layer — `src/components/`

Four modules, three of which have a barrel:

| Module | Exports | Barrel |
|---|---|---|
| `components/Button/` | `Button`, `ButtonLink` | ✅ `index.ts` |
| `components/Input/` | `Input` | ✅ `index.ts` |
| `components/PageHero/` | `PageHero` | ❌ **no barrel** — import `@/src/components/PageHero/PageHero` |
| `components/typography.tsx` | `Title`, `Text` | — (single file) |

Full prop-level detail is in [shared-components.md](shared-components.md).

### 3.4 Library layer — `src/lib/`

Three files, each a single source of truth for one kind of fact:

| File | Exports | Rule |
|---|---|---|
| `src/lib/academy.ts` | `ACADEMY_NAME`, `ACADEMY_IDENTITY`, `ACADEMY_TAGLINE`, `ACADEMY_MISSION`, `ACADEMY_VISION`, `SUPERVISOR_NAME`, `SUPERVISOR_BIRTH_PERIOD`, `SUPERVISOR_SUMMARY` | Quoted verbatim from the official profile document. **Never re-type these strings in a component.** |
| `src/lib/academySocial.ts` | `ACADEMY_SOCIAL_CHANNELS` (5 channels), `AcademySocialId`, `AcademySocialChannel` | The only place a social URL is written. `x` is flagged `placeholder: true`. |
| `src/lib/storageEvents.ts` | `onStorageWrite(listener)` | Patches `Storage.prototype.setItem` once so same-tab writes can be observed. |

---

## 4. Import conventions

| Alias | Target | Example |
|---|---|---|
| `@/…` | the repository root (`tsconfig.json` `paths`) | `@/src/features/programs/data/lookup` |

`@/src/…` — not `@/features/…` — because the alias is the root, not `src/`. Both
spellings appear in the repository; `@/src/…` is the dominant one.

Deep relative imports inside a feature are normal (`../data/lookup`,
`../../hooks/useOrders`). Cross-feature imports should be avoided; when unavoidable,
prefer the feature's `types/` module.

---

## 5. Rendering model

| Mode | Files | Notes |
|---|---|---|
| **Async server component** | `programs/[programSlug]/page.tsx`, `programs/[programSlug]/[courseSlug]/page.tsx`, `shop/product/[id]/page.tsx` | Await `params`, resolve the entity, `notFound()` when absent, render the feature page with the entity as a prop |
| **Client route file** | `app/page.tsx`, `auth/signup`, `auth/forgetpassword`, `auth/otpverification`, `dev/buttons`, `dev/inputs` | These need `useRouter` / `useSearchParams` |
| **Sync server component** | the remaining route files, both `layout.tsx` files, both `not-found.tsx` files | Thin wrappers |

Three deliberate decisions in the root layout (`src/app/layout.tsx`):

1. **No `cookies()`** — the comment at lines 12–14 says keeping it out lets every route
   render statically. A `cookies()` call would opt the whole tree into dynamic
   rendering.
2. **`<ThemeScript/>` in `<head>`** — a synchronous inline script, so the stored theme
   classes are on `<html>` before the first paint (no flash of the wrong theme).
3. **No client provider in the root layout** — the only providers in the app live in
   `src/app/shop/layout.tsx`, so the shop's cart state is scoped to the shop routes.

---

## 6. Data flow

```
src/features/<f>/data/*.ts        ── plain modules, compiled into the bundle
            │
            ├── data/lookup.ts    ── pure selectors: getXById, getXBySlugs, isPlayable…
            │        │
            │        └── feature pages (server)  ── resolve, notFound(), pass as props
            │
            └── feature hooks      ── useMemo / useState / useSyncExternalStore
                     │
                     └── client components
```

Two styles of access coexist:

| Style | Example | When |
|---|---|---|
| **Server-side resolution** | `getProgramBySlug()` in the route file | The entity is needed for metadata or for a 404 decision |
| **Client-side selection** | `useProducts(filters)` memoised over the module | The result depends on user input (filters, search) |

Neither crosses a network boundary — there is no fetch layer. The one module that looks
like a service seam, `src/features/eshop/services/eshopApi.ts`, resolves mocks and has
**zero import sites**; `submitOrderRequest()` in it throws. The checkout bypasses it and
calls `useOrders().submitOrder()` directly
(`src/features/eshop/components/checkout/CheckoutPage.tsx:95`).

---

## 7. State model

There are exactly **three** state mechanisms in the application.

### 7.1 React state — component-local

The normal case. `useState` / `useReducer` inside a feature component or hook. Not
persisted.

### 7.2 Context — one provider, one scope

| Provider | File | Scope | State |
|---|---|---|---|
| `EshopProvider` | `src/features/eshop/context/EshopContext.tsx` | Mounted by `src/app/shop/layout.tsx` → covers `/shop`, `/shop/checkout`, `/shop/orders`, `/shop/product/[id]` | Cart and wishlist, persisted to `localStorage` |
| `CartDrawerProvider` | `src/features/eshop/context/CartDrawerContext.tsx` | Nested inside `EshopProvider` | Drawer open/closed |
| `QueryClientProvider` | `src/features/programs/components/ThumbnailProvider.tsx` | Feature-local, mounted by the watch page | TanStack Query cache for lesson thumbnails |

`EshopContext` hydrates from `localStorage` in an effect and **only writes after
hydration** (`EshopContext.tsx:154-159`) — otherwise the initial empty state would
overwrite a stored cart.

### 7.3 Browser storage — `localStorage`, read through `useSyncExternalStore`

Ten keys. The full table, with the shapes and the read/write sites, is in
[data-and-state.md](data-and-state.md) §3.

Two subscription mechanisms are in play:

| Mechanism | Catches | Used by |
|---|---|---|
| The `storage` event | writes from **other** tabs | every storage hook |
| `onStorageWrite()` (`src/lib/storageEvents.ts`) | writes from the **same** tab | `useThemeMode`, `useGenderMode`, `useCurrentUser` |

> `useTheme` (`src/features/theme/useTheme.ts`) subscribes to the `storage` event but
> **not** to `onStorageWrite`, so a same-tab theme change made through it does not
> notify `useThemeMode`. This is a latent desync — see
> [known-gaps.md](known-gaps.md) §4.

---

## 8. Where does new code go?

| You are adding | Put it in | Not in |
|---|---|---|
| A new page | `src/app/<segment>/page.tsx` + `src/features/<domain>/pages/` | A page component directly under `src/app/` |
| A reusable visual primitive | `src/components/<Name>/` with a `README.md` and an `index.ts` barrel | A feature folder |
| A feature-specific component | `src/features/<domain>/components/` | `src/components/` |
| Catalogue data | `src/features/<domain>/data/<entity>.ts` + a selector in `data/lookup.ts` | A literal array inside a component |
| Official copy | `src/lib/academy.ts` / `src/lib/academySocial.ts` | A duplicated string in two components |
| User-facing strings of one feature | `src/features/<domain>/labels.ts` (the pattern used by `profile` and `programs`) | Inline Arabic strings in JSX |
| A form's validation | `src/features/<domain>/schema/index.ts` (Zod) | Ad-hoc checks in the component |
| Persisted state | A named key in a feature `context/` or `hooks/` file, with a documented shape | A bare `localStorage.setItem` inside a component |

---

## 9. Conventions in force

| Convention | Where it is enforced |
|---|---|
| `'use client'` only where interactivity is needed | file header |
| Zod for form validation | `src/features/*/schema/index.ts` |
| `clsx` + `tailwind-merge` for class composition | `src/components/*/…Styles.tsx` (`cn()`) |
| Tailwind v4 `@utility` for the type scale | `src/app/typescale.css` |
| Logical properties (RTL-safe) instead of `left`/`right` | throughout `src/app/globals.css` |
| No arbitrary type sizes | ESLint `no-restricted-syntax` ban on `text-[Npx]` in a class name literal |
| No inline `fontSize` | ESLint `no-restricted-syntax` ban on `style={{ fontSize }}` |
| Arabic copy lives in the source file, in Arabic | — |

---

## 10. Related

- [routing.md](routing.md) — every URL and what it does
- [features.md](features.md) — the feature-by-feature behaviour
- [data-and-state.md](data-and-state.md) — the catalogue and the persisted state
- [design-system.md](design-system.md) — tokens, themes, type scale
