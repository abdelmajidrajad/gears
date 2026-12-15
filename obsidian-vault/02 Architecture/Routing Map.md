---
title: Routing Map
tags: [gheras/architecture, routing]
project: gheras-academy
updated: 2026-11-15
sources: ["src/app/**"]
---

# Routing Map

App root: `src/app`. **No** middleware, **no** API route handlers (`route.ts`),
**no** server actions, **no** route groups, **no** `loading.tsx` / `error.tsx` /
`template.tsx`. Segment-level `not-found.tsx` exists only under `programs/` and
`shop/product/[id]/`. Root `not-found.tsx` absent.

## All routes

| Route | File | Rendering | Notes |
| --- | --- | --- | --- |
| `/` | `src/app/page.tsx` | `'use client'` shell → `LandingPage` | |
| `/about-us` | `src/app/about-us/page.tsx` | server → `AboutPage` | static `metadata` |
| `/all-programs` | `src/app/all-programs/page.tsx` | server → `<Suspense>` → `AllProgramsPage` | inline loading skeleton |
| `/contact-us` | `src/app/contact-us/page.tsx` | server → `ContactPage` | metadata + `robots index/follow` |
| `/privacy-policy` | `src/app/privacy-policy/page.tsx` | server → `PrivacyPolicyPage` | metadata + robots |
| `/supervisor` | `src/app/supervisor/page.tsx` | server → `SupervisorPage` | |
| `/login` | `src/app/login/page.tsx` | server → `LoginPage` | ⚠️ duplicate of `/auth/login` |
| `/auth/login` | `src/app/auth/login/page.tsx` | server → `LoginPage` | canonical for auth flow |
| `/auth/signup` | `src/app/auth/signup/page.tsx` | `'use client'` | pushes `/auth/login` or `/auth/otpverification?email=` |
| `/auth/otpverification` | `src/app/auth/otpverification/page.tsx` | `'use client'` | `useSearchParams` inside `<Suspense fallback={null}>` |
| `/auth/forgetpassword` | `src/app/auth/forgetpassword/page.tsx` | `'use client'` | |
| `/programs` | `src/app/programs/not-found.tsx` | → `ProgramNotFoundScreen` | no `/programs` index page |
| `/programs/[programSlug]` | `.../[programSlug]/page.tsx` | **async server** | `generateStaticParams` over `PROGRAMS`; `generateMetadata`; `notFound()` on unknown slug |
| `/programs/[programSlug]/[courseSlug]` | `.../[courseSlug]/page.tsx` | **async server** | `generateStaticParams` over `COURSES`; `<Suspense fallback={<WatchPageSkeleton/>}>` → `WatchPage` |
| `/shop` | `src/app/shop/page.tsx` | server → `ShopPage` | layout mounts eshop providers |
| `/shop/layout.tsx` | | server | `EshopProvider` → `CartDrawerProvider` — see [[State Management]] |
| `/shop/checkout` | `src/app/shop/checkout/page.tsx` | server → `CheckoutPage` | order submit throws (no API) |
| `/shop/orders` | `src/app/shop/orders/page.tsx` | server | `redirect('/profile?tab=orders')` |
| `/shop/product/[id]` | `.../[id]/page.tsx` | **async server** | `generateStaticParams` over `MOCK_PRODUCTS`; own `not-found.tsx` |
| `/profile` | `src/app/profile/page.tsx` | server → `<Suspense fallback={<ProfileSkeleton/>}>` → `ProfilePage` | metadata from `PAGE_META` |
| `/dev/buttons`, `/dev/inputs` | `src/app/dev/*/page.tsx` | `'use client'` | `NODE_ENV === 'production' → notFound()`; Playwright targets |

## Root layout (`src/app/layout.tsx`)

- `<html lang="ar" dir="rtl" suppressHydrationWarning>`; `<ThemeScript />` in `<head>`
- body: `${tajawal.variable} ${ibmPlexSansArabic.variable} md-typescale-body-large min-h-full flex flex-col bg-surface-page text-ink font-sans transition-colors duration-300 antialiased`
- metadata: title `أكاديمية غراس العلم`

## SEO primitives present/absent

Present: static `metadata` on 7 routes; `generateMetadata` on 3 dynamic routes
(program, course, product — Arabic titles, suffix `| أكاديمية غراس العلم`).
**Absent:** `metadataBase`, OG/Twitter tags, canonical/alternates, `sitemap.ts`,
`robots.ts`, `manifest.ts`, JSON-LD, `viewport` export.

> [!tip] Dynamic params come from local mock modules via lookup helpers ([[Data Flow & Fetching]]). `params` is a **Promise** in these files (`const { programSlug } = await params`) — Next 16 style; keep it.

Related: [[00 Home]] · [[Data Flow & Fetching]] · [[Folder Conventions]] · [[Architecture Decisions]]
