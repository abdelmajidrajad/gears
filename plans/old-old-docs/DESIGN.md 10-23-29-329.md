# DESIGN — FEAT-04 Authentication

**Unit:** `FEAT-04` · **Directory:** `plans/requirements/FEAT-04-authentication/`
**Requirements:** `REQ-021`…`033`, `REQ-070`…`073` · **Stories:** `US-P1-013`…`021`, `US-P2-003`, `004`, `015`, `US-X-008`, `015`, `016`, `018`
**Design system:** `src/app/globals.css` · `src/app/typescale.css` · `src/components/{Button,Input}`
**Rules applied:** Web Interface Guidelines — forms (labels, autocomplete, paste, focus-first-error, submit-state), accessibility (labels, keyboard, announcements), focus states, content & copy, hydration safety, locale & i18n, navigation & state, dark mode & theming.

> All five auth screens are **one design**: one split layout, one form grammar, one error
> grammar, one button grammar. The screens differ only in their fields and their copy.

---

## 1. Screens & layout

### 1.1 The shared layout — `AuthSplitLayout`

```
┌──────────────────────────────┬───────────────────────────────┐
│  brand panel                 │  form panel                    │
│  (hidden below `lg`)         │                               │
│                              │  ┌─────────────────────────┐  │
│  academy identity            │  │  form                   │  │
│  gradient / artwork          │  │  fields                 │  │
│  the official statement      │  │  error summary (if any)  │  │
│                              │  │  [primary action]       │  │
│                              │  └─────────────────────────┘  │
│                              │  ← رجوع / link               │
└──────────────────────────────┴───────────────────────────────┘
```

The brand panel carries `ACADEMY_IDENTITY` and `ACADEMY_MISSION` — the official
statements, from `src/lib/academy.ts`. The form panel is the only interactive region,
so the whole form fits in one column and one scroll on a phone.

### 1.2 `/auth/login` (and the duplicate `/login`)

```
┌─ form panel ─────────────────────────────┐
│  تسجيل الدخول                              │
│  البريد الإلكتروني                          │
│  [input: type=email  📧]                    │
│  كلمة المرور                     [إظهار]    │
│  [input: type=password  👁]                 │
│  [ نسيت كلمة المرور؟ ]                      │
│  ⚠ بيانات الدخول غير صحيحة…  (form error)  │
│  [        تسجيل الدخول        ]             │
│  ليس لديك حساب؟ [أنشئ حسابًا]              │
└─────────────────────────────────────────────┘
```

### 1.3 `/auth/signup`

```
┌─ form panel ─────────────────────────────────────────────┐
│  إنشاء حساب                                                │
│  الاسم الأول            [input]                            │
│  الاسم الأخير           [input]                            │
│  البريد الإلكتروني      [input type=email]                 │
│  رقم الهاتف   [🇸🇦 +966 ▾] [input type=tel]                │
│  اسم تيليجرام (اختياري) [input]                            │
│  كلمة المرور            [input type=password] [strength]   │
│  تأكيد كلمة المرور      [input type=password]              │
│  [hidden honeypot: website]                                │
│  [        إنشاء الحساب        ]                            │
│  لديك حساب؟ [تسجيل الدخول]                                 │
└─────────────────────────────────────────────────────────────┘
```

### 1.4 `/auth/otpverification`

```
┌─ form panel ───────────────────────────────┐
│  التحقق من الرمز                           │
│  أرسلنا رمزًا إلى [email]                  │
│  [1][2][3][4][5][6]   ← 6 boxes            │
│  [إعادة الإرسال بعد 00:45]                 │
│  ⚠ (form error)                            │
│  [      تأكيد الرمز      ]                 │
└─────────────────────────────────────────────┘
```

### 1.5 `/auth/forgetpassword`

Three steps in one screen: **e-mail → code → new password**. The step indicator is
text, not a graphic: `1. البريد الإلكتروني · 2. الرمز · 3. كلمة المرور الجديدة`.

---

## 2. Component map

| Need | Use | Action |
|---|---|---|
| Text / password / email / tel input | `Input` (`variant: text \| elevated`, `iconPosition: prefix \| suffix`, `trailing`) | ✓ exists — ➕ it needs `type`, `name`, `inputMode`, `autoComplete` support |
| Primary action | `Button variant="elevated" tone="primary"` | ✓ exists |
| Text action | `Button variant="text" tone="neutral"` | ✓ exists |
| Country picker | `CountrySelect` — 44 countries, a combobox | ✓ exists — ➕ promote it to the shared layer; it is the app's only select |
| Phone input | `PhoneInput` | ✓ exists |
| OTP input | `OtpInput` — 6 boxes | ✓ exists |
| Password strength | `PasswordStrength` — 5 levels + unmet requirements | ✓ exists |
| Show/hide password | the `trailing` slot of `Input` | ✓ exists — ➕ it must be a `<button>` with `aria-label` and `aria-pressed` |
| Split layout | `AuthSplitLayout` | ✓ exists — ➕ promote to the shared layer |
| Form error summary | inline banner | ✓ exists (contact form pattern) — ➕ no shared component |
| Field error | the `Input`'s `hasError` + a message | ✓ exists |
| Toast / banner | — | ❌ **no toast kit** — and the auth flows must not introduce one; the error summary is the pattern |
| Demo credentials | the `<details>` disclosure | ⚠️ exists — **must be removed** before the backend lands (`INT-011`) |
| Dialog / drawer | — | ❌ none needed |
| **Sign-out control** | — | ➕ **does not exist anywhere** — `REQ-032` needs a place in the header (`US-P2-015`) |

---

## 3. Interaction & state design — the required logic

| Story | Trigger | State | UI | Copy (Arabic) |
|---|---|---|---|---|
| `US-P1-013` | submit the signup form | `submitting` → `success` | the button spins, then the page navigates to `/auth/otpverification?email=` | `جارٍ إنشاء الحساب…` |
| `US-P1-014` | a weak password is submitted | `field error` | the message under the password field | `كلمة المرور ضعيفة. اجعلها أقوى بإضافة حروف كبيرة وأرقام ورموز.` |
| `US-P1-015` | a duplicate e-mail is submitted | `field error` | the message under the e-mail field | `البريد الإلكتروني مسجل مسبقًا` |
| `US-P1-016` | typing a number | `validating` | the expected length is shown; the field is marked invalid on blur | `رقم الهاتف غير صحيح` |
| `US-P1-017` | submit valid credentials | `submitting` → `success` | the button spins (`جارٍ المصادقة…`), then the session is written and the header changes | `تم تسجيل الدخول` |
| `US-P1-018` | invalid credentials | `form error` | the summary **above** the fields, `role="alert"` — never a field error | `بيانات الدخول غير صحيحة، يرجى التحقق وإعادة المحاولة` |
| `US-P1-019` | submit the code | `submitting` → `success` | the boxes validate, then the screen returns to sign-in with the e-mail filled | `تم التحقق` |
| `US-P1-020` | complete the three steps | per step | the step indicator advances; the new password is stored | `تم تحديث كلمة المرور` |
| `US-P1-021` | typing a password | `strength` | the meter shows the level and the unmet requirements | `قوية` / `متوسطة` / `ضعيفة` |
| `US-P2-003` | a reload | `signed in` | the header shows `لوحتي` | — |
| `US-P2-004` | a session change in any tab | `signed in / guest` | every surface agrees | — |
| `US-P2-015` | activate the sign-out control | `signed out` | the server session is destroyed and the header returns to the guest state | `تسجيل الخروج` |
| `US-X-015` | sign in | `session` | the cookie is `httpOnly` — invisible to the page | — |
| `US-X-016` | too many failed attempts | `throttled` | the same refusal for a valid and an invalid account | `تم تجاوز عدد المحاولات المسموح بها. حاول لاحقًا.` |
| `US-X-018` | — | — | nothing to show — the guarantee is invisible | — |

**The required logic in one sentence:** *validation happens on blur, submission reports at
form level, the button owns the pending state, and nothing in this unit uses a toast.*

---

## 4. The four error places

| Place | When | What shows | Rule |
|---|---|---|---|
| **Field** | a value fails its rule on blur | the message directly under the field; the input gets `aria-invalid` and `aria-describedby` pointing at the message | ✅ the pattern exists in the contact form |
| **Form** | the submission is refused (bad credentials, a throttled attempt, a server error) | a summary above the fields, `role="alert"`, and **focus moves to the first error** | ➕ **focus-first-error is missing** — the guideline requires it |
| **Section** | the country list is open | it is a listbox, not an error | n/a |
| **Page** | the route is unknown | the segment 404 | ✓ |

**Two rules the template's grammar requires and the code should honour:**
1. **Field errors never replace the form error.** `US-P1-018` explicitly says the
   credential failure is form-level.
2. **The error message states the next step**, not just the problem:
   `بيانات الدخول غير صحيحة، يرجى التحقق وإعادة المحاولة` ✓ — it already does.

---

## 5. Persona behaviour

| Story | Guest | Signed-in student | Operator |
|---|---|---|---|
| `US-P1-013`…`US-P1-021` | the auth flows | n/a — the flows are for guests | n/a |
| `US-P2-003`, `US-P2-004` | n/a | the session is visible and consistent | the session is visible |
| `US-P2-015` | n/a | the sign-out control appears | the sign-out control appears |

**The sign-out control has no home yet.** Today the header shows the profile icon and
the dashboard CTA. `REQ-032` needs somewhere for `تسجيل الخروج` — the profile dropdown
is the conventional place, and the profile page is FEAT-05's.

---

## 6. Accessibility checklist

| Rule | Status | Note |
|---|---|---|
| Form controls need a label or `aria-label` | ✓ | `Input` supports `aria-label` and `aria-describedby`; ➕ confirm every auth field has one |
| Labels clickable (`htmlFor` or wrapping) | ➕ | verify — the labels must be `<label htmlFor>` |
| `autocomplete` + a meaningful `name` | ➕ | **`autocomplete="email"`, `"new-password"`, `"current-password"`, `"tel"`, `"one-time-code"`** — none of this can be left to the browser |
| `autocomplete="off"` on non-auth fields | ➕ | the optional Telegram field should not trigger a password manager |
| Correct `type` and `inputmode` | ➕ | `type="email"`, `type="password"`, `type="tel"` + `inputMode="tel"`, `type="text"` + `inputMode="numeric"` for the OTP |
| `spellCheck={false}` on e-mails, codes, usernames | ➕ | **not set today** — the OTP boxes and the e-mail field must disable it |
| Never block paste | ✓ | nothing prevents paste — ➕ keep it that way; the OTP **must** accept a pasted code |
| Errors inline next to fields | ✓ | the contact form's pattern |
| Focus the first error on submit | ➕ | missing |
| Submit stays enabled until the request starts | ✓ | the button spins during `submitting` |
| Placeholders end with `…` and show the pattern | ➕ | ➕ e.g. `name@example.com…` — the guideline's `…` convention |
| Visible focus | ✓ | `focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]` |
| `aria-label` on the show/hide password toggle | ➕ | `إظهار كلمة المرور` / `إخفاء كلمة المرور` — as a `<button>` with `aria-pressed` |
| Decorative icons `aria-hidden="true"` | ✓ | `Input`'s icon slot |
| OTP boxes announced | ✓ | `aria-label="الرقم N"` |
| Country combobox keyboard support | ✓ | Arrow / Enter / Space / Escape / Tab |
| The combobox follows the combobox pattern | ➕ | `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant` — verify |
| Async updates announced | ➕ | the cooldown and the submit state need a `role="status"` / `aria-live="polite"` region |
| `<button>` for actions, `<a>`/`<Link>` for navigation | ✓ | the "نسيت كلمة المرور؟" and "أنشئ حسابًا" links must be `Link`s |
| Headings hierarchical | ➕ | one `<h1>` per screen (the screen title) |
| Error message includes the fix | ✓ | the credential error does |
| Hydration safety | ✓ | the client pages hydrate inside their own boundary; ➕ `suppressHydrationWarning` is only on `<html>` |
| Theme: `color-scheme` | ✓ | inherited from the root |
| Native `<select>` in dark mode | ➕ | the country list is custom — it must set its own background in both themes |
| Locale: `translate="no"` | ➕ | the academy name in the brand panel |
| Touch targets | ➕ | the OTP boxes and the country trigger must clear 44 px |
| `touch-action: manipulation` | ➕ | not set in the app |
| `overscroll-behavior` on the country list | ➕ | a scrollable popup should contain its own overscroll |

---

## 7. Motion & theming

| Element | Motion | Reduced-motion |
|---|---|---|
| Field error appearing | `opacity` + a small `transform` | ➕ verify it stops |
| Password strength segments | `background-color` | stops |
| Button spinner | `transform` (rotate) | ➕ the spinner is an essential loading affordance and **must not** stop under reduced motion |
| Country list opening | `opacity` + `transform` | stops |
| Split panel reveal | `transform` | stops |

**Theming.** The brand panel uses a fixed gradient (it must not flip with the theme); the
form panel uses `bg-surface-card` + `text-ink` and must be legible in both themes and in
both gender palettes. Field borders use `--ring-field`, which flips in dark.

---

## 8. Copy & content

- All validation messages are the **approved strings** from
  `src/features/auth/schema/index.ts` — they are the contract, not a suggestion.
- The e-mail placeholder should show the pattern: `name@example.com…`.
- The password strength meter's requirement list is the same source of truth as the
  strength function.
- The cooldown reads `إعادة الإرسال بعد 00:45` — ➕ use `Intl.NumberFormat` for the
  digits, or keep them Arabic-Indic consistently with the rest of the Arabic copy.
- Every loading string ends with `…`: `جارٍ المصادقة…`.
- The demo credentials disclosure must be **removed** before any real account exists
  (`INT-011`).

---

## 9. Edge cases & failure modes

| Case | Design |
|---|---|
| The e-mail is already registered | the field error on the e-mail field, not a toast |
| The e-mail is registered *after* the form was filled | a form-level error, and the e-mail field keeps its value |
| The OTP is wrong | the boxes show the error; the code is cleared; the resend cooldown continues |
| The OTP is pasted as `123 456` | ➕ the paste must be normalised (strip spaces) — the code accepts paste but may not normalise |
| The server is unreachable | a form-level error that says what to do; the button returns to enabled |
| The session expires mid-use | ➕ **no expiry exists today** — the first request that finds an invalid session must return the user to the guest state gracefully |
| The account is throttled | the same message for a valid and an invalid account (no user enumeration) |
| The country list has 44 entries | the list must be keyboard-scrollable and must contain the overscroll |
| The user presses Enter in the OTP | ➕ the form must submit from the OTP field |
| The browser autofills the password | the field must accept it — the strength meter must re-evaluate |

---

## 10. Open design questions

| # | Question | Blocked by |
|---|---|---|
| 1 | Where does the sign-out control live — a header menu, or the profile page? | `INT-006`, `REQ-032` |
| 2 | Should the phone field be optional, given the academy's own records collect it? | a product decision |
| 3 | Is the Telegram field worth keeping in the signup form? It is registration-only and has no login path | `INT-026` |
| 4 | Should the demo-credentials disclosure survive into the backend era (as a "demo account" link)? | `INT-011` |
| 5 | What does the throttled-attempt message read, and is the window visible to the user? | `INT-005` |
| 6 | Do the six OTP boxes need to become one field for the visually impaired? | `INT-012` |
