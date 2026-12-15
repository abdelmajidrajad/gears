---
title: Environment & Config
tags: [gheras/tooling, env, config]
project: gheras-academy
updated: 2026-11-15
sources: ["playwright.config.ts", "tsconfig.json", ".gitignore", ".kilocode/mcp.json", "next.config.ts"]
---

# Environment & Configuration

> [!warning] **This app has no externalized configuration.** No `.env`, `.env.local`,
> `.env.example`, no `NEXT_PUBLIC_*`, no `import.meta.env`, no runtime config module,
> no env validation. Do not assume env vars exist; if a feature needs one, that's a
> new decision requiring user sign-off.

## Every env reference in the repo (exhaustive)

| Variable | Location | Purpose |
| --- | --- | --- |
| `process.env.NODE_ENV` | `src/app/dev/buttons/page.tsx:14`, `src/app/dev/inputs/page.tsx:13` | `notFound()` in production (hides dev showcases) |
| `process.env.NODE_ENV` | `src/features/auth/pages/SignUp.tsx`, `LoginPage.tsx` | dev-only console logging |
| `process.env.CI` | `playwright.config.ts:6` | `forbidOnly` |

## Config files

| File | Contents |
| --- | --- |
| `next.config.ts` | only `images.remotePatterns`: `flagcdn.com`, `i.ytimg.com` |
| `tsconfig.json` | `strict: true`, target ES2017, `moduleResolution: bundler`, `jsx: react-jsx`, `paths: { "@/*": ["./*"] }`, includes `.next/types`, excludes `node_modules`. No `vitest/globals` types (tests import explicitly) |
| `postcss.config.mjs` | `@tailwindcss/postcss` only |
| `eslint.config.js` | flat config; see [[Testing Setup]] |
| `.gitignore` | ⚠️ ignores `docs` and `tests` (new files there silently untracked), `kilo.json`, `.kilo/plans/*.md`, `.kilo/agents/*.md`, `*.local`, `test-results`, `.next`. **No `.env*` rule** — a future `.env` would be committed by default |

## Secrets hygiene

> [!danger] `.kilocode/mcp.json` (git-tracked) contains a plaintext `STITCH_API_KEY`.
> Treat it as compromised/rotatable; never add more secrets to tracked files. The
> only legit runtime env is `NODE_ENV`.

## MCP / agent tooling (`.kilocode/mcp.json`)

`playwright`, `chrome-devtools`, `stitch`, `aioli` (points at dead `aioli-design` MCP), `filesystem` — all local stdio servers.

Related: [[00 Home]] · [[Scripts & Commands]] · [[Testing Setup]] · [[Known Constraints & Tech Debt]]
