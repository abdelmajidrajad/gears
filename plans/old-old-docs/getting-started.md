# Getting started

Everything needed to run, inspect and debug the site locally.

---

## 1. Prerequisites

| Tool | Requirement | Why |
|---|---|---|
| Node.js | **≥ 20.9.0** (`next@16.3.3` declares `engines.node >= 20.9.0`) | Next.js 16 runtime |
| npm | 10+ (ships with Node 20/22/24) | the lockfile is `package-lock.json` |
| Git | any recent version | the repo is a git working tree |

There is **no** `.env` file, **no** `.env.example`, and **no** `.env*` rule in
`.gitignore` — the application reads no environment variables other than the three
listed in §5. If you add a `.env`, add the ignore rule yourself first
(see [security-and-privacy.md](security-and-privacy.md)).

---

## 2. Install and run

```bash
git clone https://github.com/MostafaAmer-dev/gears-new-front-website.git
cd gears-new-front-website
npm install          # installs from package-lock.json (403 KB, fully pinned)

npm run dev          # http://localhost:3000
```

`npm run dev` starts `next dev`. The site is Arabic and right-to-left; open it in a
browser with a window at least 1024 px wide for the full navigation, or below 768 px for
the mobile bottom navigation.

### Production build

```bash
npm run build        # next build
npm start            # next start
```

`npm run build` prerenders the three dynamic routes from the catalogue
(`generateStaticParams`) and emits a static shell for every other route. The root layout
deliberately avoids `cookies()` so that routes stay statically renderable — see
[architecture.md](architecture.md) §5.

---

## 3. Scripts

| Script | Command | Today |
|---|---|---|
| `dev` | `next dev` | — |
| `build` | `next build` | — |
| `start` | `next start` | — |
| `lint` | `eslint` | ❌ **fails** — 1 error, 1 warning (see [testing-and-quality.md](testing-and-quality.md)) |
| `typecheck` | `tsc --noEmit` | ✅ passes |
| `test` | `vitest run` | ❌ **fails** — 6 of 47 assertions |
| `test:watch` | `vitest` | ❌ same failures, watch mode |
| `test:visual` | `playwright test` | ❌ **fails** — 15 of 15, no snapshot baselines |
| `test:visual:update` | `playwright test --update-snapshots` | writes the missing baselines |
| `gen:typescale` | `node scripts/generate-typescale.mjs > src/app/typescale.css` | ⚠️ **destructive** — see §6 |
| `verify:typescale` | `node scripts/generate-typescale.mjs \| diff - src/app/typescale.css` | ❌ **fails** — see §6 |

Two more scripts live in `scripts/` and are **not** wired to npm:

| Script | What it does |
|---|---|
| `scripts/generate-typescale.mjs` | Emits the M3 type-scale tokens and utilities. Read-only when piped to `diff`; writes only through `gen:typescale`. |
| `scripts/migrate-typography.mjs` | One-shot codemod that rewrites legacy `text-*` classes to `md-typescale-*` **in place**, across the working tree. Run manually with `node scripts/migrate-typography.mjs`; it is not idempotent and not covered by tests. |

---

## 4. Mock credentials

Authentication is mocked in `src/features/auth/data/mockData.ts`. Three accounts are
seeded (`MOCK_USERS`, line 14):

| Role | E-mail | Password | First / last name |
|---|---|---|---|
| `student` | `student@giras.edu` | `student123` | Sarah Smith |
| `faculty` | `faculty@giras.edu` | `faculty123` | Morgan Lee |
| `staff` | `staff@giras.edu` | `staff123` | Admin Khalil |

| Mock value | Where | Value |
|---|---|---|
| One-time code | `MOCK_OTP` (`mockData.ts:38`) | `123456` |
| Sign-in methods | `LoginMethod` (`src/features/auth/config/loginMethods.ts:4`) | `'email'` **only** |
| Seeded users storage | `mock.users.v1` (`mockData.ts:46`) | `User[]`, JSON |
| Session storage | `mock.session.v1` (`src/features/auth/pages/LoginPage.tsx:19`) | `{email, userId, firstname, lastname}` |

> The login page renders the credential list on purpose, inside a collapsed
> `<details>` disclosure (`src/features/auth/pages/LoginPage.tsx:270-289`), so a
> reviewer can sign in without reading the source. **It is shipped in the client
> bundle** — see [security-and-privacy.md](security-and-privacy.md).

### Passwords in the mock store

`mock.users.v1` stores the password **in cleartext** (`mockData.ts:92`). Registered
accounts are written to the same key with the same shape. This is a mock, not a
credential store — but it means the browser holds a readable copy of every password
entered on the site.

---

## 5. Environment variables

The whole repository reads exactly three environment variables:

| Variable | Read at | Effect |
|---|---|---|
| `NODE_ENV` | `src/app/dev/buttons/page.tsx:14`, `src/app/dev/inputs/page.tsx:13` | `production` → the showcase pages call `notFound()` and return 404 |
| `CI` | `playwright.config.ts` (`forbidOnly: !!process.env.CI`) | Playwright fails the run on `.only` |
| `NEXT_ALLOWED_DEV_ORIGINS` | `next.config.ts:6-11` | Comma-separated extra origins for the dev server (e.g. a LAN address for phone testing). Optional; the allowlist is never widened by default |

```bash
# allow a phone on the same Wi-Fi to load the dev server
NEXT_ALLOWED_DEV_ORIGINS=http://192.168.1.20:3000 npm run dev
```

---

## 6. The type-scale generator is currently broken

`src/app/typescale.css` carries the header *"GENERATED by scripts/generate-typescale.mjs
— do not edit by hand"* and contains **65 `--md-sys-typescale-*` tokens** plus **15
`@utility md-typescale-*` classes**.

The generator emits plain classes (`.md-typescale-display-large { … }`) while the
committed file uses the Tailwind v4 `@utility` form (`@utility md-typescale-display-large
{ … }`). Consequences:

- `npm run verify:typescale` **fails** with a diff on every one of the 15 utilities.
- `npm run gen:typescale` **overwrites** `src/app/typescale.css` with the plain-class
  form, which **destroys the Tailwind v4 utility layer** — the classes stop being
  generated by Tailwind and the file diverges from the committed one.

**Do not run `gen:typescale` until the generator emits `@utility`.** Fixing it is
`INT-015` in `plans/intake/INTAKE-LOG.md`; the full detail is in
[known-gaps.md](known-gaps.md) §6.

---

## 7. The development showcase pages

Two routes render the shared primitives as a prop matrix. Both call `notFound()` when
`NODE_ENV === "production"`, so they are unreachable in a production build.

| Route | File | Shows |
|---|---|---|
| `/dev/buttons` | `src/app/dev/buttons/page.tsx` | `Button` and `ButtonLink` across variants × tones × sizes × icon positions, plus override rows, interaction states and icon-only cells. Cells carry `data-visual="…"` attributes for the Playwright spec. |
| `/dev/inputs` | `src/app/dev/inputs/page.tsx` | `Input` across variants × sizes × icon positions, override rows, and the default/hover/focus/disabled/error states |

Both pages inject an inline `<style>` that disables transitions and animations, so the
snapshots are stable.

---

## 8. What is real and what is mocked

| Area | Status | Detail |
|---|---|---|
| Programme, course and lesson catalogue | ✅ **Real** | 11 / 25 / 51 records compiled into the source tree (`src/features/programs/data/`) |
| Shop catalogue | ✅ **Real** | 12 products, 12 reviews (`src/features/eshop/data/`) |
| Copy and identity | ✅ **Real** | `src/lib/academy.ts`, `src/lib/academySocial.ts` |
| Auth, OTP, session | ❌ **Mock** | `src/features/auth/data/mockData.ts` |
| Profile data | ❌ **Mock** | `fetchProfile()` resolves after 400 ms (`src/features/profile/data/mockProfile.ts`) |
| Orders | ❌ **Mock** | In-memory list seeded from `MOCK_ORDERS`; **not persisted** — a reload loses them |
| Cart and wishlist | ⚠️ **Browser-only** | `localStorage`, scoped to the browser, never merged into an account |
| Enquiry form | ⚠️ **No delivery** | Opens the visitor's mail client via `mailto:` (`src/features/contact/components/ContactForm.tsx:88`) |
| Payment | ❌ **None** | The checkout has no payment step at all |
| Media | ⚠️ **External** | YouTube embeds, `i.ytimg.com` posters, MP4/HLS streams from third-party origins |
| Email, analytics, error monitoring | ❌ **None** | — |

---

## 9. Everyday tasks

```bash
# a feature branch
git checkout -b feature/<name>

# before opening a pull request
npm run typecheck
npm run lint          # currently red — see the doc
npm test              # currently red — see the doc

# explore the catalogue data quickly
node -e "const s=require('fs').readFileSync('src/features/programs/data/lessons.ts','utf8');console.log((s.match(/status: 'locked'/g)||[]).length+' locked lessons')"

# find every place a storage key is touched
grep -rn "mock.session.v1" src/
```

> **Git policy.** In this repository, agents are restricted to read-only git commands
> (`git status`, `git log`, `git diff`, `git show`, `git blame`, …). Commits, branches,
> staging and pushes are run by a human. See `.kilo/rules/git-readonly.md`.
