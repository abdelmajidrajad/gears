# Routing

**21 addresses** under `src/app/`: 20 route pages, one segment without an index page, and
two segment-scoped 404 boundaries.

---

## 1. The route table

| URL | File | Mode | Renders | Metadata |
|---|---|---|---|---|
| `/` | `src/app/page.tsx` | client | `features/landing/pages/LandingPage` | — (inherits the root) |
| `/about-us` | `src/app/about-us/page.tsx` | server | `features/about/pages/AboutPage` | ✅ `metadata` (L5–8) |
| `/all-programs` | `src/app/all-programs/page.tsx` | server → Suspense | `features/programs/pages/AllProgramsPage` | ✅ `metadata` (L4–7) |
| `/auth/forgetpassword` | `src/app/auth/forgetpassword/page.tsx` | client | `features/auth/pages/ForgetPassword` | ❌ |
| `/auth/login` | `src/app/auth/login/page.tsx` | server | `features/auth/pages/LoginPage` | ❌ |
| `/auth/otpverification` | `src/app/auth/otpverification/page.tsx` | client → Suspense | `features/auth/pages/OtpVerification` | ❌ |
| `/auth/signup` | `src/app/auth/signup/page.tsx` | client | `features/auth/components/AuthSplitLayout` → `features/auth/pages/SignUp` | ❌ |
| `/contact-us` | `src/app/contact-us/page.tsx` | server | `features/contact/pages/ContactPage` | ✅ + `robots` (L4–9) |
| `/dev/buttons` | `src/app/dev/buttons/page.tsx` | client | `Button` / `ButtonLink` matrices | ❌ — 404 in production |
| `/dev/inputs` | `src/app/dev/inputs/page.tsx` | client | `Input` matrices | ❌ — 404 in production |
| `/login` | `src/app/login/page.tsx` | server | `features/auth/pages/LoginPage` **— duplicate of `/auth/login`** | ❌ |
| `/privacy-policy` | `src/app/privacy-policy/page.tsx` | server | `features/privacy/pages/PrivacyPolicyPage` | ✅ + `robots` (L4–9) |
| `/profile` | `src/app/profile/page.tsx` | server → Suspense | `features/profile/pages/ProfilePage` | ✅ (L6–9) |
| `/programs/[programSlug]` | `src/app/programs/[programSlug]/page.tsx` | **async server** | `features/programs/pages/ProgramDetailPage` | ✅ `generateMetadata` |
| `/programs/[programSlug]/[courseSlug]` | `src/app/programs/[programSlug]/[courseSlug]/page.tsx` | **async server** → Suspense | `features/programs/pages/WatchPage` | ✅ `generateMetadata` |
| `/shop` | `src/app/shop/page.tsx` | server | `features/eshop/components/shop/ShopPage` | ✅ (L4–7) |
| `/shop/checkout` | `src/app/shop/checkout/page.tsx` | server | `features/eshop/components/checkout/CheckoutPage` | ✅ (L4–7) |
| `/shop/orders` | `src/app/shop/orders/page.tsx` | server | **nothing** — `redirect('/profile?tab=orders')` (L4) | ❌ |
| `/shop/product/[id]` | `src/app/shop/product/[id]/page.tsx` | **async server** | `features/eshop/components/product/ProductPage` | ✅ `generateMetadata` |
| `/supervisor` | `src/app/supervisor/page.tsx` | server | `features/supervisor/pages/SupervisorPage` | ✅ (L4–8) |

### Boundaries and non-page files

| File | Serves | Notes |
|---|---|---|
| `src/app/layout.tsx` | every route | root layout — see [architecture.md](architecture.md) §5 |
| `src/app/shop/layout.tsx` | the four `/shop/**` routes | mounts `EshopProvider` → `CartDrawerProvider` |
| `src/app/programs/not-found.tsx` | 404 for the `/programs` segment | renders `features/programs/components/ProgramNotFoundScreen` |
| `src/app/shop/product/[id]/not-found.tsx` | 404 for `/shop/product/[id]` | inline JSX, `ButtonLink` back to `/shop` |
| `src/app/fonts.ts` | — | `next/font/google` wrappers |
| `src/app/globals.css` | — | the token layer |
| `src/app/typescale.css` | — | generated type scale |
| `src/app/favicon.ico` | `/favicon.ico` | Next.js special file |

### What is **not** there

No `middleware.ts`, no `route.ts` (API route), no `loading.tsx`, no `error.tsx`, no
`global-error.tsx`, no `template.tsx`, no root `not-found.tsx`, no `sitemap.ts`, no
`robots.ts`, no `manifest.ts`, no `opengraph-image.tsx`.

Two of these matter in practice:

- **No root `not-found.tsx`** — a 404 outside a segment that has its own boundary falls
  back to Next.js's built-in page.
- **No `error.tsx`** — an uncaught render error falls through to Next.js's default error
  screen instead of a designed one.

---

## 2. The dynamic routes

### `/programs/[programSlug]`

| | |
|---|---|
| Param | `programSlug: string` |
| `generateStaticParams` | `PROGRAMS.map(p => ({ programSlug: p.slug }))` — 11 slugs |
| Lookup | `getProgramBySlug(programSlug)` — exact slug match |
| Unknown slug | `notFound()` → **404** → `src/app/programs/not-found.tsx` |
| Metadata | `${program.titleAr} \| أكاديمية غراس العلم` + `program.descriptionAr`; `{}` when unknown |

The 11 slugs: `gheras-sharia`, `malaka`, `awiah-ilm`, `watazawadoo`, `himam`,
`ghiras-girls`, `madarij-ilm`, `mudarasa`, `riyad-aljannah`, `turath`, `amsiya`.

### `/programs/[programSlug]/[courseSlug]`

| | |
|---|---|
| Params | `programSlug: string`, `courseSlug: string` |
| `generateStaticParams` | every course paired with its programme — 25 pairs; courses whose `programId` matches no programme are dropped |
| Lookup | `getCourseBySlugs(programSlug, courseSlug)` — the programme slug **or** its numeric id (`"1"`) **or** `prog-1` is accepted, then the course must match both `course.programId` and `course.slug` |
| Unknown pair | `notFound()` → **404** → `src/app/programs/not-found.tsx` |
| Suspense | `fallback={<WatchPageSkeleton courseTitle={…} />}` |
| Metadata | `${course.titleAr} \| ${program.titleAr} \| أكاديمية غراس العلم` + `course.descriptionAr` |

Because the numeric-id form resolves, `/programs/1/usul-al-fiqh` renders the same
course as `/programs/gheras-sharia/usul-al-fiqh`, even though only the slug form is
prerendered.

### `/shop/product/[id]`

| | |
|---|---|
| Param | `id: string` |
| `generateStaticParams` | `MOCK_PRODUCTS.map(p => ({ id: p.id }))` — 12 ids (`book-1`…`book-9`, `kit-1`…`kit-3`) |
| Lookup | `getProductById(id)` |
| Unknown id | `notFound()` → **404** → `src/app/shop/product/[id]/not-found.tsx` |
| Metadata | `${product.titleAr} \| أكاديمية غراس العلم` + `product.descAr` |

No route exports `dynamicParams`, `revalidate` or `dynamic`, so the default applies:
unmatched params are rendered on demand and 404 through `notFound()`.

---

## 3. The `/programs` segment

There is **no `src/app/programs/page.tsx`**. `/programs` therefore resolves to nothing —
only `/programs/<slug>` does. The segment still owns a `not-found.tsx`, which is what an
unknown programme slug renders.

---

## 4. The duplicate login route

`/login` and `/auth/login` render **the same component** (`features/auth/pages/LoginPage`).
`/login` is the one the site links to: `LandingPage` pushes `/login`
(`src/features/landing/pages/LandingPage.tsx:27`), and the navigation bar's `onEnterApp`
does the same in 12 feature files. `/auth/login` is the canonical-looking path.

Keeping both is tracked as `INT-026` in `plans/intake/INTAKE-LOG.md`.

---

## 5. Redirects and suspense boundaries

| Route | Behaviour |
|---|---|
| `/shop/orders` | `redirect('/profile?tab=orders')` — a 307. `ProfilePage` reads the `tab` query parameter and writes it back with `router.replace`, so the back button behaves |
| `/all-programs` | Suspense with a local `AllProgramsLoadingSkeleton` fallback (L9–28) |
| `/profile` | Suspense with `<ProfileSkeleton />` (L13–15) |
| `/auth/otpverification` | Suspense with `fallback={null}` around a local `OtpVerificationGate` that reads `?email=` through `useSearchParams()` |

---

## 6. Metadata coverage

| | Count |
|---|---|
| Addresses with a `metadata` or `generateMetadata` export | **11 of 21** |
| — static `metadata` exports | 8 route files + the root layout |
| — `generateMetadata` | the 3 dynamic routes |
| Addresses with **no** metadata | `/login`, `/auth/login`, `/auth/signup`, `/auth/otpverification`, `/auth/forgetpassword`, `/shop/orders`, `/programs` (404), `/shop/product/[id]` (404), `/dev/buttons`, `/dev/inputs` |

| Platform-level metadata | Present? |
|---|---|
| `metadataBase` | ❌ — an absolute URL cannot be produced |
| `alternates.canonical` | ❌ — absent on all 21 |
| `openGraph` / `twitter` | ❌ — no link previews anywhere |
| `robots` | Partially — inline on `/contact-us` and `/privacy-policy` only; no `robots.ts` |
| `sitemap.ts` / `manifest.ts` / JSON-LD | ❌ |

The two pages most worth sharing — the programme detail and the product detail — do
publish a title and a description. The gaps are on the auth and utility routes and on
the platform-level artefacts. Tracked as `INT-011`.

---

## 7. The production gate on the showcase pages

```tsx
// src/app/dev/buttons/page.tsx:14-16  (and src/app/dev/inputs/page.tsx:13-15)
if (process.env.NODE_ENV === 'production') {
    notFound()
}
```

`NODE_ENV` is inlined at build time, so a production build serves 404 for both. There is
no `not-found.tsx` inside `/dev`, so Next.js's built-in 404 page is what renders.
