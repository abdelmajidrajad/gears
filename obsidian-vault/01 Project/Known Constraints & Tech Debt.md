---
title: Known Constraints & Tech Debt
tags: [gheras/project, debt, constraints]
project: gheras-academy
updated: 2026-11-15
sources: ["repo-wide audit", ".kilocode/mcp.json", ".gitignore"]
---

# Known Constraints & Technical Debt

Verified findings, risk-ranked. Cite these in plans; don't rediscover them.

## 🔴 High risk

1. **`verify:typescale` is broken; `gen:typescale` is destructive.** The generator (`scripts/generate-typescale.mjs:21`) emits plain `.md-typescale-*` classes, but the committed `src/app/typescale.css:72-190` uses Tailwind v4 `@utility md-typescale-*`. `verify:typescale` diffs and fails; running `gen:typescale` would overwrite `@utility` with plain classes and break the utility layer. Fix = change generator line to emit `@utility md-typescale-… {`. See [[Typography Scale]].
2. **Phantom `zod` dependency** — imported by auth + contact schemas, not in `package.json`; resolved transitively via dead `aioli-design`. See [[Tech Stack]].
3. **Plaintext secret committed** — `STITCH_API_KEY` inside tracked `.kilocode/mcp.json`. Needs rotation + removal by the human.
4. **No backend.** `eshopApi.submitOrderRequest()` throws `'Order submission API not implemented'`. Checkout cannot complete. All data is mock (see [[Auth & Mock Backend]]).

## 🟠 Structural debt

5. **Duplicate login routes** — `/login` (`src/app/login/page.tsx`) and `/auth/login` render the same `LoginPage`; landing pushes to `/login`, auth pages push to `/auth/login`.
6. **Cart providers mounted twice** — `src/app/shop/layout.tsx` and `src/features/profile/pages/ProfilePage.tsx:229–236` each mount `EshopProvider`+`CartDrawerProvider`; cart state can desync between `/shop` and `/profile`.
7. **No error boundaries** — zero `error.tsx`/`global-error.tsx`/`loading.tsx`; a client throw blanks the page.
8. **`cn()` duplicated** — `Button/buttonStyles.tsx:13` ≡ `Input/inputStyles.tsx:13`; no `src/lib/cn.ts`.
9. **Duplicate theme store** — `theme/useTheme.ts` vs `theme/useThemeMode.ts` (same `gheras_theme` key + logic; `useThemeMode` additionally observes same-tab writes via [[Custom Hooks & Lib|storageEvents]]).
10. **Duplicated OTP UI logic** — `maskEmail` + 60s resend cooldown copy-pasted between `auth/pages/ForgetPassword.tsx` and `auth/pages/OtpVerification.tsx`.
11. **Triplicated `LoginMethod`** — `auth/type/index.ts`, `auth/config/loginMethods.ts`, zod literal in `auth/schema/index.ts`.
12. **Dead code** — `aioli-design`, `motion` deps; `src/components/typography.tsx` (`Title`/`Text` unused); `mockData.phoneExists/telegramExists`; `auth/type` interfaces (`Login`, `Register`, `ForgotPassword`, `ResetPassword`); IBM Plex font load.
13. **No i18n despite bilingual data model** — data carries `titleAr`/`titleEn` but only `*Ar` renders; `<html lang="ar" dir="rtl">` hardcoded.

## 🟡 Tooling & repo hygiene

14. **`.gitignore` ignores `docs` and `tests`** (lines 18–19) while existing files there are tracked. Any **new** file under `docs/` or `tests/` is silently untracked — needs `git add -f`.
15. **No CI** — nothing runs lint/typecheck/test/verify on push.
16. **Playwright baselines not committed** — `tests/visual/button.spec.ts-snapshots/` is empty; `test:visual` fails on first run until `test:visual:update` baselines are generated and committed. `tests/visual/input.spec.ts` doesn't exist despite its snapshot dir and `/dev/inputs` page existing. `@axe-core/playwright` installed but never used.
17. **Stale docs** — `README.md` (phantom zod, fake i18n, wrong structure), `docs/typography-migration-report.md` (+4px vs actual +6px), `.kilo/skills/app-styling-theming-skill/SKILL.md` (a plan, not a skill; claims `next.config.ts` has `ignoreBuildErrors` — it doesn't), `.kilo/agent-manager.json` (references deleted worktrees), `scripts/migrate-typography.mjs` (references a deleted plan file; **mutates working tree in place, no dry-run, not wired to npm**).
18. **`firebase-debug.log` at root** — leftover Firebase CLI OAuth log; zero Firebase code/deps/config in the repo. Safe to delete.
19. **Committed screenshot binaries** — `.playwright-mcp/*.png` (~3.8 MB) + `rtl-check-profile.png` tracked in git.

> [!tip] When a task touches any of these, reference the item number in your plan instead of re-auditing.

Related: [[00 Home]] · [[Rules]] · [[Tech Stack]] · [[Typography Scale]] · [[Environment & Config]]
