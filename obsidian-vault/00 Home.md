---
title: Home
tags: [gheras/home, moc]
project: gheras-academy
updated: 2026-11-15
repo: gears-new-front-website
---

# 🏠 Gheras Academy — Agent Vault

Knowledge base for **أكاديمية غراس العلم (Gheras Academy)** — an Arabic-first, RTL,
LMS-style website: programs, courses, video lessons, e-shop, profile, auth.
Repo: `gears-new-front-website` · package name `gheras-academy` · Next.js 16.3.3.

## Map of Content

| Section | Notes | Start here when… |
| --- | --- | --- |
| **Project** | [[Project Overview]] · [[Tech Stack]] · [[Architecture Decisions]] · [[Folder Conventions]] · [[Build & Deployment]] · [[Known Constraints & Tech Debt]] | onboarding, planning, risk assessment |
| **Architecture** | [[Routing Map]] · [[Data Flow & Fetching]] · [[State Management]] · [[Auth & Mock Backend]] | touching routes, data, or state |
| **Components** | [[Shared Components]] · [[Feature Inventory]] · [[Custom Hooks & Lib]] | building UI |
| **Styling** | [[Styling System Overview]] · [[Color Tokens]] · [[Typography Scale]] · [[Spacing Shadows & Motion]] · [[Theming Pipeline]] | any visual change |
| **Tooling** | [[Environment & Config]] · [[Scripts & Commands]] · [[Testing Setup]] | running/verifying work |
| **Agent Docs** | [[Helpers]] · [[Skills]] · [[Rules]] | before writing any code |

## Recommended reading order for a new agent session

1. [[Rules]] — hard constraints, non-negotiable.
2. [[Helpers]] — what already exists; never reinvent.
3. [[Folder Conventions]] + [[Routing Map]] — where things live.
4. [[Styling System Overview]] + [[Typography Scale]] — the token system.
5. [[Testing Setup]] + [[Scripts & Commands]] — how to verify.

## Quick facts

| Fact | Value |
| --- | --- |
| App root | `src/app` (there is **no** root-level `app/`) |
| Language | Arabic only, `<html lang="ar" dir="rtl">` hardcoded in `src/app/layout.tsx` |
| Styling | Tailwind CSS v4 (CSS-first `@theme` in `src/app/globals.css`, **no `tailwind.config.ts`**) |
| Type scale | Generated M3 scale, `md-typescale-*` utilities (`src/app/typescale.css`) |
| Backend | **None.** No API routes, no server actions, no middleware. All data is mock |
| State | React Context + `useReducer` + `useSyncExternalStore`; React Query only in programs feature |
| Tests | Vitest (unit + axe) · Playwright (visual, chromium only) |
| CI | **None.** No `.github/`, no deploy config |

> [!danger] Read [[Rules]] before your first edit. Git is **read-only** for agents in this repo (`.kilo/rules/git-readonly.md`) — all commits/pushes are done by the human.

> [!warning] The repo `README.md` is materially stale (claims zod dependency, i18n `useTranslation()`, root `app/`, `THEME.md`, `tailwind.config.ts` — none exist). Trust this vault and the source, not the README.

Related: [[00 Home]]
