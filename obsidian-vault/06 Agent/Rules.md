---
title: Rules
tags: [gheras/agent, rules]
project: gheras-academy
updated: 2026-11-15
sources: [".kilo/rules/git-readonly.md", "eslint.config.js", "src/app/globals.css", "repo-wide"]
---

# 📏 Rules — hard constraints & conventions

Violations break builds, visual regression, or the gender/dark theme flips.

## R1 · Git is read-only (repo policy)
`.kilo/rules/git-readonly.md`: agents never create/modify/delete/publish git state — no add, commit, push, branch, stash, checkout, worktree, config, hooks, `.git/` edits, `gh` writes, no dry-run variants of mutating commands, no chaining/piping into git. Provide the human copy-pasteable commands instead.

## R2 · Typography
- Text sizes **only** via `md-typescale-*` roles (ESLint-enforced against `text-[Npx]` literals and inline `fontSize`).
- Never hand-edit `src/app/typescale.css`; never run `npm run gen:typescale` until the generator emits `@utility` (it currently would destroy the utility layer — [[Typography Scale]]).
- No letter-spacing anywhere: keyword `tracking-*` is neutralized; arbitrary tracking (e.g. `tracking-[0.18em]`) is forbidden and must be removed on sight. Arabic joins break.

## R3 · Colors & theming
- No hardcoded hex/rgb in components — consume tokens ([[Color Tokens]]).
- Any new accent color needs all 4 combos (light/dark × female/male); gradients use `--grad-*` stops.
- Known naming trap: `accent-green` is pink by default. Read the token table, not the name.

## R4 · Naming standards
- Components `PascalCase.tsx`; hooks `useX`; features `src/features/<name>/{components,pages,hooks,data,types}` (plural `types`; `auth/type/` is legacy-only).
- Imports via `@/src/...`. Barrels: only `theme` and the shared components have them — deep imports elsewhere.
- Don't add a second `SOCIAL_LINKS`-style name collision; alias on import.

## R5 · Forbidden patterns
- New global providers in the root layout (React Query / eshop contexts are deliberately scoped).
- New `localStorage` access without SSR guards / hydration-race protection ([[State Management]]).
- `left`/`right` physical CSS in RTL-relevant styles (use logical properties).
- Restoring the original `Storage.prototype.setItem` in `storageEvents` consumers.
- Dead deps: don't import `aioli-design` or `motion`; don't remove them (or fix the phantom `zod`) without an explicit dependency-cleanup task.
- Spreading gsap/ogl/vidstack beyond their single sanctioned files.
- Committing secrets (precedent: `STITCH_API_KEY` leak in `.kilocode/mcp.json`).

## R6 · Accessibility
- Icon-only `Button` requires `aria-label` (component warns; tests assert).
- Forms: label + `aria-describedby` via `Input` props; `aria-invalid` on error; keyboard support for custom popups (follow `CountrySelect`: Arrow/Enter/Space/Escape/Tab).
- Respect `prefers-reduced-motion` for new animations; keep axe clean (Button matrix is the bar).
- Keep `lang`/`dir` semantics; Arabic labels for OTP boxes pattern (`aria-label="الرقم N"`).

## R7 · Performance (implicit budget — none is codified)
- Landing-only heavy effects must stay landing-only; lazy/behind-`Suspense` for watch/profile data shells (existing pattern).
- No new animation libraries; CSS keyframes + existing hooks suffice.
- Fonts: only Tajawal weights 400/500/700/800 exist — pick from those; `font-synthesis: none` means no faux weights.

## R8 · Security
- No secrets in tracked files. `.env*` doesn't exist — if introduced, it must be gitignored first (human action; current `.gitignore` would commit it).
- Mock credentials/OTP are non-production placeholders; never present them as real auth.

## R9 · Commits & process
- No commit convention is codified (no commitlint/husky). README suggests `feature/*` branches; the human performs all git operations.
- New files under `docs/` or `tests/` are gitignored — human must `git add -f` ([[Known Constraints & Tech Debt]] #14).
- Verification before handoff: `npm run lint && npm run typecheck && npm test && npm run build`.

## R10 · Truth sources
- This vault > source code > `docs/` > `README.md` (stale). If vault and code disagree, code wins — update the vault note.

> [!danger] Any task requiring a git write, a new dependency, a new env var, or i18n introduction is a **user-decision task**, not an autonomous one.

Related: [[00 Home]] · [[Helpers]] · [[Skills]] · [[Known Constraints & Tech Debt]]
