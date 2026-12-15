---
title: Architecture Decisions
tags: [gheras/project, architecture, adr]
project: gheras-academy
updated: 2026-11-15
sources: ["src/app/layout.tsx", "src/features/**", "src/app/globals.css"]
---

# Architecture Decisions (as-built)

No formal ADR log exists (`docs/superpowers/{plans,specs}/` are empty). These are
the decisions observable in the code:

1. **Feature-based structure.** `src/features/<name>/{components,pages,hooks,data,types,lib,schema,config}` — routes in `src/app` are thin server shells that delegate to `'use client'` feature pages. See [[Folder Conventions]].
2. **Static-first rendering.** Root layout has no `cookies()` so every route can render statically; dynamic program/course/product routes use `generateStaticParams` over local mock modules. Quote from `src/app/layout.tsx`: *"Keeping the root layout free of cookies() lets every route render statically."*
3. **Thin server shells, fat client pages.** Only 3 route files are async server components; ~96 feature files carry `'use client'`. Consequence: page logic is client-side; SEO surface is limited to metadata exports.
4. **Mock backend contract.** Data access goes through `data/lookup.ts` / `services/eshopApi.ts` modules so a future API can swap in behind the same signatures (`eshopApi.ts` already has `TODO(api): POST /orders`). See [[Data Flow & Fetching]] and [[Auth & Mock Backend]].
5. **React Query is feature-local, not global.** `QueryClientProvider` mounts inside `ThumbnailProvider` (programs watch page) only — no root provider. Deliberate minimalism; do not "fix" by mounting globally without discussion.
6. **Token-driven theming.** All colors flow through CSS custom properties declared in `@theme` (`globals.css`); dark and gender modes override token values on `.dark` / `.male` classes — components never hardcode theme variants. See [[Theming Pipeline]].
7. **Generated M3 type scale.** `src/app/typescale.css` is generated (`scripts/generate-typescale.mjs`, +6px bump over M3 baseline) and consumed as Tailwind v4 `@utility` classes. See [[Typography Scale]].
8. **Class-based dark mode before paint.** Inline `ThemeScript` in `<head>` sets `.dark`/`.male` on `<html>` from `localStorage`/`prefers-color-scheme` to avoid FOUC; `@custom-variant dark (&:where(.dark, .dark *))`.
9. **CSS-first Tailwind v4.** No `tailwind.config.ts`; all design tokens in `@theme` blocks of `src/app/globals.css`; `globals.css` imports Tailwind via `@import "../../node_modules/tailwindcss"`.
10. **Path alias `@/*` → repo root.** Internal imports read `@/src/features/...` (note the `src` segment). Mirrored in `vitest.config.ts` and satisfied by `tsconfig.json` `"paths": { "@/*": ["./*"] }`.

Related: [[00 Home]] · [[Folder Conventions]] · [[State Management]] · [[Theming Pipeline]]
