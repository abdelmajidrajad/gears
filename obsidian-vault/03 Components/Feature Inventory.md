---
title: Feature Inventory
tags: [gheras/components, features]
project: gheras-academy
updated: 2026-11-15
sources: ["src/features/**"]
---

# Feature Inventory (`src/features/`)

Ten features. Path prefix below: `src/features/`. All page components are `'use client'`.

## landing (~30 components)
`pages/LandingPage.tsx` (route `/`). Notable: `Hero`, `GradientWaves/` (**ogl WebGL**, only usage), `AccordionGallery` (**gsap**, only usage), `GlassSurface/`, `Dock/`, `OptionWheel`, `SlideBar`, `FloatingNavWheel`, `BorderGlow/`, `NavBar` (+`NavBar.types.ts`), `Footer`, `CountUp`, `CourseCard`, `SectionHeader`, `Testimonials`, `MobileBottomNav`, `ContinueLearning`, `CommendationPager` (imports `@/src/public/gheras-logo.png`). Hooks: [[Custom Hooks & Lib]]. Data: `data/{landingSections,metrics,Testimonials,categories,offers,footer,courses}.ts`. Types: `schema/index.ts` (landing uses `schema/` for its types — no `types/` dir). Pushes to `/login` (not `/auth/login`).

## programs
Routes: `/all-programs`, `/programs/[programSlug]`, `/programs/[programSlug]/[courseSlug]`. Pages: `AllProgramsPage`, `ProgramDetailPage`, `WatchPage` (mounts `ThumbnailProvider`, `PlaylistPanel`, `VideoPlayer` — **vidstack**). Components: `ProgramCard/CourseCard` + skeletons, `FilterBar`, `ProgramsHero`, `ProgramInfoDialog`, `ProgramNotFoundScreen`, `WatchPageSkeleton`. Data: `data/{programs,courses,lessons,categories,programDetails,lookup}.ts`. Lib: `lib/thumbnails.ts`. Hooks: `useLessonProgress`, `useLessonThumbnail`. Types: `types/index.ts` (`Program`, `Course`, `Lesson`, `LessonStatus = 'available'|'locked'`, `CourseLevel`, `ProgramStatus`, …). Labels: `labels.ts` (`STATUS_LABELS`, `WATCH_LABELS`, …).

## auth
See dedicated [[Auth & Mock Backend]].

## eshop
Routes: `/shop` (+layout with providers), `/shop/product/[id]`, `/shop/checkout`, `/shop/orders`. **Page components under `components/{shop,checkout,product,orders,shared}/` — no `pages/` dir.** `shared/`: `CartDrawer`, `PageSubHeader`, `SkeletonGrid`, plus `FloatingCartButton`, `MobileShopNav`. Contexts + hooks + `lib/format.ts` (`SHIPPING_FEE = 5`, `FREE_SHIPPING_THRESHOLD = 50`, `formatPrice`, `formatDateAr`, `generateOrderId`) + `services/eshopApi.ts` stub. Types in `types/index.ts` (`Product` with `titleAr`/`titleEn`, `CartItem`, `Order`, `OrderStatus`, `Review`, `ProductFilters`, `SortOption`, …).

## profile
Route `/profile`. ~24 components: `ProfileHeader/Hero/Skeleton/Error`, `TabNavigation`, `StudentInfoCard`, `CurrentCourseCard`, `Enrolled/CompletedCourseCard` + sections, `CourseCarousel`, `WishlistCard/Section`, `CertificateActions`, `ProgressBar`, `StatTile`, `QuickStatsGrid`, `ProfileEditModal`, `FloatingActionButton`, `Avatar`, `InfoRow`. Also embeds eshop providers + `CartDrawer` for the orders tab. `labels.ts` (huge Arabic constants incl. `PAGE_META`), `utils/{format,initials,relativeTime}.ts` (Intl `ar-EG-u-nu-latn`), `hooks/useProfileData`, `data/mockProfile`, `types/index.ts`.

## contact
Route `/contact-us`. `ContactHero`, `ContactBentoGrid`, `ContactForm(+Field)`, `ChannelCard`, `ContactMap`, `ContactSocialLinks`, `SocialIcons`, `iconRegistry.ts`. Config `config/contact-config.ts` (`INQUIRY_TYPES`, copy), data `data/contact.ts` (`CONTACT_CHANNELS`, `SOCIAL_LINKS`, `FATAYAT_GHERAS`, `MAP_EMBED_URL`), zod `schema/index.ts` (`contactSchema`, `ContactFormData`).

## privacy
Route `/privacy-policy`. `PolicyToc`, `PolicySection`, `PolicyContact`, `hooks/useActiveSection`, `data/privacyPolicy.ts` (`PRIVACY_POLICY`, `PRIVACY_CONTACT_EMAIL = 'privacy@gheras.academy'`), `privacy.css`, types in `schema/index.ts`.

## about / supervisor
Single-page features: `about/pages/AboutPage.tsx` (596 lines), `supervisor/pages/SupervisorPage.tsx` (537 lines, imports `src/public/supervisor/*.png`).

## theme (shared, not routed)
`ThemeScript.tsx`, `ThemeToggle.tsx`, `GenderModeToggle.tsx`, hooks `useTheme` / `useThemeMode` / `useGenderMode`, `index.ts` barrel (only feature with one). See [[Theming Pipeline]].

Related: [[00 Home]] · [[Shared Components]] · [[Custom Hooks & Lib]] · [[Folder Conventions]]
