# FEAT-04 — Authentication

**Unit:** `FEAT-04` · **Directory:** `plans/requirements/FEAT-04-authentication/`
**Pages owned:** 5 · **Requirements:** 17 · **Stories:** 16 · **Layer:** `FE` (frontend, as built) + `BE` (4 requirements)

> This is the **requirement file for this unit**. **All five authentication operations
> live here** — the sign-in pair, registration, one-time-code verification and password
> reset — because they share one principal, one set of validation schemas, one credential
> store and one session contract. They are one unit, not five.

## Pages owned

| Address | Route file | Renders | Rendering | Notes |
|---|---|---|---|---|
| `/login` | `src/app/login/page.tsx` | `src/features/auth/pages/LoginPage.tsx` | server shell → client | **Duplicate** of `/auth/login`; the landing page pushes this one (`INT-026`) |
| `/auth/login` | `src/app/auth/login/page.tsx` | `src/features/auth/pages/LoginPage.tsx` | server shell → client | The canonical sign-in route |
| `/auth/signup` | `src/app/auth/signup/page.tsx` | `src/features/auth/pages/SignUp.tsx` | `'use client'` | Pushes `/auth/otpverification?email=` on success |
| `/auth/otpverification` | `src/app/auth/otpverification/page.tsx` | `src/features/auth/pages/OtpVerification.tsx` | `'use client'`, `useSearchParams` inside `<Suspense fallback={null}>` | The code is `123456` |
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

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ✅ 17/17 |
| Every story maps to a page this unit owns | ✅ 16/16 |
| Uncovered pages | none — all five auth pages are covered |
| Orphan stories | none |

## Sibling units

| Unit | Relationship | Where it shows up here |
|---|---|---|
| `FEAT-01` Landing | **The only caller.** The header CTA decides whether to offer registration | `US-P1-004` / `US-P2-005` |
| `FEAT-03` Learning | **Consumes this unit's principal** to evaluate the entitlement | `REQ-074` (`US-X-017`) |
| `FEAT-05` Profile | **Consumes this unit's session** to bind the dashboard to the user | `US-P2-017` (`REQ-042`) |
| `FEAT-06` E-shop | Merges the anonymous cart into the account at sign-in | `US-X-014` (`REQ-081`) |
| `FEAT-11` Platform | Builds the server session, the hash store, the rate limiter and the e-mail delivery | `REQ-070`…`073` |
| `FEAT-09` Theming | Supplies the tokens and both theme axes for the auth layout | `US-X-013` |

## Where to read next

- `SPECIFICATION.md` — the technical specification for this unit
- `USER-STORIES.md` — this unit's 16 stories plus the cross-feature awareness table
- `../../phase-1/REQUIREMENTS.md` §9 (FEAT-04) — the catalogue rows
- `../../phase-2/USER-STORIES.md` §2.5.1 — the global story index and traceability matrix
- `../../phase-5/VERIFICATION-REPORT.md` §2 — the conformance matrix for this unit
