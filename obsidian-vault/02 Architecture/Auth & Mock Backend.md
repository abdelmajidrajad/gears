---
title: Auth & Mock Backend
tags: [gheras/architecture, auth, mock]
project: gheras-academy
updated: 2026-11-15
sources: ["src/features/auth/**"]
---

# Auth & Mock Backend

Auth is fully client-side against a localStorage-backed mock. **No real backend, no
next-auth, no Firebase SDK** (root `firebase-debug.log` is CLI-login noise only).

## Mock store — `src/features/auth/data/mockData.ts`

- Seed users (`MOCK_USERS`): `student@giras.edu`/`student123`, `faculty@giras.edu`/`faculty123`, `staff@giras.edu`/`staff123`
- `MOCK_OTP = '123456'`
- API: `getAllUsers()`, `findMockUser(identifier, password, method)`, `emailExists`, `phoneExists`, `telegramExists` (last two unused), `verifyMockOtp`, `registerUser(payload): { ok: true; user } | { ok: false; reason: 'duplicate_email' }`, `resetMockUsers()`
- Storage: `mock.users.v1`. Session written by `LoginPage` to `mock.session.v1` as `{ email, userId, firstname, lastname }`.

## Pages (`src/features/auth/pages/`, all `'use client'`)

- `LoginPage.tsx` (default export) — mode machine `'signIn' | 'signUp' | 'forgot' | 'otp'`; uses `loginSchema`, `findMockUser`, `AuthSplitLayout`, `Input`, `Button`
- `SignUp.tsx` — props `{ onBackToSignInAction, showBackButton = true, onCompleteAction? }`; `usePhoneInput('+962')`, `registerSchema`, `registerUser`, `PhoneInput`, `FieldInput`, `PasswordStrengthMeter`
- `OtpVerification.tsx` — props `{ email, onVerified, onBack }`; 60s resend cooldown
- `ForgetPassword.tsx` — props `{ onBackToSignInAction(email) }`; 3-step flow (email → OTP → new password)

Route shells: `/auth/login`, `/auth/signup`, `/auth/otpverification` (reads `?email=` via `useSearchParams` under `<Suspense>`), `/auth/forgetpassword`, plus duplicate `/login`.

## Validation — `src/features/auth/schema/index.ts` (zod, phantom dep)

- `loginSchema` — discriminated union with a **single** `'email'` member (pointless union but works)
- `registerSchema` — names, email, phone, optional telegramId (`/^[a-zA-Z0-9_]+$/`, 5–32), password min 8, confirmPassword; refinements: match + `evaluatePassword(...).accepted`
- `forgotPasswordSchema` — email
- Exported types: `LoginSchema`, `RegisterSchema`, `ForgotPasswordSchema`

## Password rules — `src/features/auth/logic/passwordStrength.ts`

`evaluatePassword(pw): { score, checks, strength, accepted }` — checks: len ≥ 8, lower, upper, digit, special. Strength ladder: `empty → veryWeak (≤1) → weak (2) → medium (3) → strong (4) → veryStrong (5)`. `accepted = strong || veryStrong`.

## Phone system

- `src/features/auth/data/authOptions.ts` — `COUNTRIES` (44 entries, `{ code, name, nameAr, dial, flagCode }`), `flagUrl(code)` → `https://flagcdn.com/<code>.svg`, `PHONE_LENGTH_BY_DIAL`, `MOBILE_PATTERNS_BY_DIAL` (44 regexes), `phoneMaxLength(dial)` (fallback 15), `validatePhoneForDial(dial, phone): { ok, reason?: 'empty'|'not_digits'|'length'|'pattern', expectedLength? }`
- `usePhoneInput(initialCountry = '+962')` — country+phone state, validation, `reset()`
- Digits normalized via [[Custom Hooks & Lib|`src/utils/digits.ts`]] (Arabic-Indic → western, dial-code stripping)

> [!tip] CountrySelect sorts with priority `SA, EG, JO, AE, KW, QA` then `nameAr` locale-compare, and supports keyboard navigation — preserve that behavior in any rework.

Related: [[00 Home]] · [[Data Flow & Fetching]] · [[Custom Hooks & Lib]] · [[Known Constraints & Tech Debt]]
