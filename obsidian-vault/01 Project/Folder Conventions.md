---
title: Folder Conventions
tags: [gheras/project, structure]
project: gheras-academy
updated: 2026-11-15
sources: ["src/**", "public/**", "tests/**"]
---

# Folder Conventions

## Top level

```
src/
├── app/          # Next.js App Router: routes, layout, fonts, globals.css, typescale.css
├── components/   # Shared UI kit: Button/, Input/, PageHero/, typography.tsx
├── features/     # Feature modules (see below) — the bulk of the code
├── lib/          # Cross-feature helpers — exactly 1 file: storageEvents.ts
├── public/       # Images imported as modules (NOT served over HTTP)
├── types/        # Global types — exactly 1 file: user.ts
└── utils/        # Pure helpers — exactly 1 file: digits.ts
public/           # Next-served static files — exactly 1 file: profile/sample-certificate.pdf
scripts/          # generate-typescale.mjs, migrate-typography.mjs
tests/            # unit/ (vitest), visual/ (playwright), e2e/ (empty)
docs/             # Program specs, design explorations, typography migration report
.kilo/            # Agent config: rules/, skills/, plans/
```

> [!warning] Two `public/` dirs. Next.js serves the **root** `public/`. `src/public/` holds the real image library and is consumed via `import img from "@/src/public/..."` (next/image gets the module). Arabic filenames exist there (e.g. `وتزودوا.png`, `همم.png`).

## Feature module layout (canonical)

```
src/features/<feature>/
├── components/   # UI building blocks (and page-level components)
├── pages/        # Top-level page component rendered by src/app route shell
├── hooks/        # Feature hooks
├── data/         # Mock data + lookup functions (server-safe)
├── lib/ | utils/ # Feature helpers/formatting
├── schema/       # Zod schemas (auth, contact, privacy, landing)
├── config/       # Static config (loginMethods, contact-config)
├── labels.ts     # Centralized Arabic string constants (profile, programs)
├── types/        # Feature types
└── animations.css|*.css  # Feature-scoped CSS, imported by feature files
```

Existing features: `about`, `auth`, `contact`, `eshop`, `landing`, `privacy`, `profile`, `programs`, `supervisor`, `theme`.

## Known inconsistencies (do not propagate, do not silently "fix" mid-task)

- `eshop` has **no `pages/`** — `ShopPage/CheckoutPage/ProductPage/OrdersPage` live under `components/{shop,checkout,product,orders}/`.
- `auth` uses `type/` (singular) — every other feature uses `types/`.
- Only `theme/` has an `index.ts` barrel; all other features require deep imports (`@/src/features/auth/components/PhoneInput`).
- `SOCIAL_LINKS` is declared twice with different shapes: `landing/data/footer.ts` and `contact/data/contact.ts` — alias imports carefully.

## Naming

- Components: `PascalCase.tsx`; hooks: `useX.ts(x)`; data/lookup: lowercase.
- Import style: `@/src/...` everywhere.
- Playwright visual hooks: `data-visual="matrix-all"` and friends on showcase pages (`src/app/dev/*`).

Related: [[00 Home]] · [[Architecture Decisions]] · [[Shared Components]] · [[Feature Inventory]]
