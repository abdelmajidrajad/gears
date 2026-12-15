---
title: Build & Deployment
tags: [gheras/project, build, deploy]
project: gheras-academy
updated: 2026-11-15
sources: ["package.json", "next.config.ts", "postcss.config.mjs"]
---

# Build & Deployment

## Commands (`package.json` scripts)

| Command | What it does |
| --- | --- |
| `npm run dev` | `next dev` (also used by Playwright webServer) |
| `npm run build` | `next build` |
| `npm start` | `next start` |
| `npm run lint` | `eslint` (flat config) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` / `npm run test:watch` | Vitest run/watch |
| `npm run test:visual` / `:update` | Playwright / snapshot update |
| `npm run gen:typescale` | Regenerates `src/app/typescale.css` — ⚠️ currently destructive, see [[Typography Scale]] |
| `npm run verify:typescale` | Diffs generated output vs committed file — ⚠️ currently failing |

## `next.config.ts` (complete)

```ts
images: { remotePatterns: [
  { protocol: "https", hostname: "flagcdn.com" },   // country flags (CountrySelect)
  { protocol: "https", hostname: "i.ytimg.com" },   // YouTube thumbnails (lesson player)
] }
```
Nothing else: no redirects, rewrites, headers, `output`, or experimental flags.

## Deployment

> [!warning] **No deployment pipeline exists.** No `vercel.json`, `netlify.toml`,
> `Dockerfile`, `Procfile`, `.github/workflows/`, `firebase.json`. Deployment is
> manual (`npm run build && npm start`) or via a platform auto-detecting Next.js.
> `skills-lock.json` contains a `deploy-to-vercel` skill, suggesting Vercel is the
> intended target — unconfirmed.

## Postinstall / engines

No `engines` field, no `.nvmrc`. `postcss.config.mjs` contains only `@tailwindcss/postcss`.

## Runtime environment

Only `NODE_ENV` (gates `/dev/*` pages) and `process.env.CI` (Playwright `forbidOnly`). See [[Environment & Config]].

Related: [[00 Home]] · [[Scripts & Commands]] · [[Environment & Config]] · [[Known Constraints & Tech Debt]]
