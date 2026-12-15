# FEAT-04 — Authentication

**Unit:** `FEAT-04` · **Directory:** `plans/requirements/FEAT-04-authentication/`
**Pages owned:** 5 · **Requirements:** 17 · **Stories:** 16 · **Layer:** `FE` (frontend, as built) + `BE` (4 requirements)
**Derived from:** `plans/phase-1/REQUIREMENTS.md` §9 (FEAT-04) · `plans/phase-2/USER-STORIES.md` §2.2 · `plans/phase-3/TECHNICAL-SPEC.md` §3.3 · `plans/phase-3/DATABASE-DESIGN.md` §3.1–§3.2 · `plans/phase-5/VERIFICATION-REPORT.md` §2.2–§2.3

> The **requirement file for this unit**. **All five authentication operations live
> here** — the sign-in pair, registration, one-time-code verification and password
> reset — because they share one principal, one credential store, one set of validation
> schemas and one session contract. **No implemented code changes.**

## Pages owned

| Address | Route file | Renders | Rendering | Notes |
|---|---|---|---|---|
| `/login` | `src/app/login/page.tsx` | `src/features/auth/pages/LoginPage.tsx` | server shell → client | **Duplicate** of `/auth/login` — the landing page pushes this one (`INT-026`) |
| `/auth/login` | `src/app/auth/login/page.tsx` | `src/features/auth/pages/LoginPage.tsx` | server shell → client | The canonical sign-in route |
| `/auth/signup` | `src/app/auth/signup/page.tsx` | `src/features/auth/pages/SignUp.tsx` | `'use client'` | Pushes `/auth/otpverification?email=` |
| `/auth/otpverification` | `src/app/auth/otpverification/page.tsx` | `src/features/auth/pages/OtpVerification.tsx` | `'use client'`, `useSearchParams` in `<Suspense>` | The code is `123456` |
| `/auth/forgetpassword` | `src/app/auth/forgetpassword/page.tsx` | `src/features/auth/pages/ForgetPassword.tsx` | `'use client'` | e-mail → code → new password |

## Requirements

| ID | Statement | Layer | Pri | Personas | Story | Status |
|---|---|---|---|---|---|---|
| REQ-021 | A visitor can register with first name, last name, e-mail, phone, optional Telegram handle and a password | FE | P0 | P1 | US-P1-013 | Approved |
| REQ-022 | Registration rejects a password that fails the strength rule, and reports the failure on the password field | FE | P0 | P1 | US-P1-014 | Approved |
| REQ-023 | Registration rejects an e-mail that already exists | FE | P0 | P1 | US-P1-015 | Approved |
| REQ-024 | The phone number is validated against the selected country's length and mobile pattern | FE | P0 | P1 | US-P1-016 | Approved |
| REQ-025 | A visitor signs in with e-mail and password | FE | P0 | P1 | US-P1-017 | Approved |
| REQ-026 | Invalid credentials produce a form-level error, never a field-level one | FE | P0 | P1 | US-P1-018 | Approved |
| REQ-027 | A visitor verifies a one-time code | FE | P0 | P1 | US-P1-019 | Approved |
| REQ-028 | A visitor resets a forgotten password through e-mail and a one-time code | FE | P0 | P1 | US-P1-020 | Approved |
| REQ-029 | The password strength meter reports five levels and its requirements | FE | P1 | P1 | US-P1-021 | Approved |
| REQ-030 | A successful sign-in persists the session in the browser and the UI reflects it | FE | P0 | P2 | US-P2-003 | Approved |
| REQ-031 | The session state is readable by any surface through one contract | FE | P0 | P2 | US-P2-004 | Approved |
| REQ-032 | A user can end their session | **BE** | P0 | P2 | US-P2-015 | **Planned** |
| REQ-033 | The auth surface is operable by keyboard and screen reader | FE | P0 | P1, P2 | US-X-008 | Approved |
| REQ-070 | A session is created server-side on sign-in and carried in an `httpOnly`, `Secure`, `SameSite` cookie that client JavaScript cannot read | **BE** | P0 | P1, P2 | US-X-015 | **Planned** |
| REQ-071 | Passwords are stored only as salted hashes (argon2id or bcrypt); plaintext or reversible storage is prohibited | **BE** | P0 | P1, P2 | US-X-018 | **Planned** |
| REQ-072 | The one-time code is generated server-side, delivered to the user's e-mail, expires after a fixed window, and is single-use | **BE** | P0 | P1 | US-P1-019 | **Planned** |
| REQ-073 | Registration, sign-in, OTP verification and password-reset attempts are rate-limited server-side per account and per IP | **BE** | P0 | P1, P2 | US-X-016 | **Planned** |

## Data owned

| Table | What it holds | Requirement | Story |
|---|---|---|---|
| `users` | the account: `email` (unique), `password_hash`, name, phone, `telegram_name`, `role`, the profile fields, `created_at`, `deleted_at` | `REQ-021`, `REQ-042`, `REQ-071`, `REQ-082` | `US-P1-013`, `US-P2-017`, `US-X-018` |
| `sessions` | the server-side session: a hashed opaque token, `user_id`, `expires_at`, `last_seen_at`, `ip` | `REQ-030`, `REQ-032`, `REQ-070` | `US-P2-003`, `US-P2-015`, `US-X-015` |

Full definitions: `plans/phase-3/DATABASE-DESIGN.md` §3.1–§3.2.
**The OTP code is not stored** — it is signed, single-use and expires (`REQ-072`).

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ✅ 17/17 |
| Every story maps to a page this unit owns | ✅ 16/16 |
| Uncovered pages | none — all five auth pages are covered |
| Orphan stories | none |
| Database tables owned | ✅ 2 — `users`, `sessions` |

## Cross-feature awareness

This unit is the **hub** of the persona model: four other units read its principal, and
one writes its session.

| This unit | Touches | The sibling stories it must stay consistent with |
|---|---|---|
| `US-P1-013` (registration) | **FEAT-01 Landing** | `US-P1-004` — the CTA that reaches this page |
| `US-P1-017`, `US-P2-003`, `US-P2-004` (sign in, session) | **FEAT-01**, **FEAT-05**, **FEAT-06** | `US-P2-005` (header), `US-P2-017` (dashboard binding), `US-X-014` (cart merge) |
| `US-P1-018` (invalid credentials) | **FEAT-11** | `US-X-016` — the same refusal must be rate-limited and identical for valid and invalid accounts |
| `US-P1-019` (the code) | **FEAT-11** | `US-O-002` — the delivery provider is the platform's e-mail integration |
| `US-P2-015` (sign out) | **FEAT-01**, **FEAT-06** | `US-P2-005` — the header returns to the guest state; the merged cart must survive |
| `US-X-015` (httpOnly cookie) | **FEAT-11**, **FEAT-03** | `US-X-017` — the server must then be able to authorise from it (`REQ-084`) |
| `US-X-016` (rate limiting) | **FEAT-11** | `US-X-019` — headers and CSRF are the same platform contract |
| `US-X-018` (password hashing) | **FEAT-11** | `US-O-002` — secrets management covers the hash salt and pepper |
| `US-X-008` (keyboard & screen reader) | **FEAT-09** | `US-X-013` — the auth layout must render in all four theme combinations |

**Inbound:** FEAT-01 sends visitors here; FEAT-03, FEAT-05 and FEAT-06 consume this
unit's principal and session.

## Where to read next

- `SPECIFICATION.md` — the technical specification
- `USER-STORIES.md` — this unit's 16 stories plus the awareness table
- `DESIGN.md` — the UI/UX design
- `../../phase-3/DATABASE-DESIGN.md` §3.1–§3.2 — the two tables this unit owns
- `../../phase-1/REQUIREMENTS.md` §9 · `../../phase-2/USER-STORIES.md` §2.5.1 · `../../phase-5/VERIFICATION-REPORT.md` §2.2
