# DESIGN — FEAT-11 Platform, security & data (the backend)

**Unit:** `FEAT-11` · **Directory:** `plans/requirements/FEAT-11-platform-backend/`
**Requirements:** `REQ-079`, `080`, `083`…`087` · **Stories:** `US-X-017`, `019`, `US-O-001`…`004`
**Design system:** `src/app/globals.css` · `src/app/typescale.css` · `src/components/{Button,Input}`
**Rules applied:** Web Interface Guidelines — forms, error placement, accessibility, navigation & state, copy, hydration safety, theming, plus the platform-specific rules (session security, destructive actions, operator surfaces).

> This unit has no shipped surface. Its design file covers the **UX that the server
> creates**: what the visitor sees when the server refuses, what the operator sees when
> they fulfil an order, and what every response carries.

---

## 1. Surfaces

### 1.1 The operator surface — `/admin/orders` (scoped by `INT-029`)

```
┌──────────────────────────────────────────────────────────────┐
│  الطلبات                                     [تصدير CSV]     │
├──────────────────────────────────────────────────────────────┤
│  [الكل] [قيد المعالجة] [تم الشحن] [تم التسليم]   ← filters   │
├──────────────────────────────────────────────────────────────┤
│  GH-103128   2026-11-26   سارة الفهد   50 ر.س   [قيد المعالجة]│
│  GH-103127   2026-11-25   محمد علي    25 ر.س   [تم التسليم]  │
│                                                    [▸] [▾]   │
├──────────────────────────────────────────────────────────────┤
│  (detail drawer: the items, the delivery details, the notes)  │
│  [تغيير الحالة ▾]                                            │
└──────────────────────────────────────────────────────────────┘
```

| Region | Content | Type role | Tokens |
|---|---|---|---|
| Title + export | the heading, a CSV export | `md-typescale-headline-small` | `text-ink` |
| Status filters | 4 chips | `md-typescale-label-medium` | `bg-accent-green/15` for the active chip |
| Order table | id, date, customer, total, status, actions | `md-typescale-body-medium` | `border-divider` |
| Status control | a select or a stepper per row | `md-typescale-label-medium` | `bg-surface-card` |
| Detail drawer | the items, the delivery details, the notes | `md-typescale-body-medium` | `bg-surface-card`, `shadow-elevation-3` |

**The operator surface is the only place a status advances**, and it is the only place
the academy's staff sign in. It must be small, fast and unambiguous.

### 1.2 The server-driven surfaces on the public site

| Surface | When it appears | Design |
|---|---|---|
| `error.tsx` | an uncaught error in a route segment | a branded fallback with a retry and a route home |
| `global-error.tsx` | an error in the root layout | a minimal, self-contained page (no layout chrome) |
| A 403 | an unauthorised request (the entitlement refusal, `REQ-074`) | a designed "you don't have access" state with the next step |
| A 404 | an unknown route | the segment's branded 404 (two exist: programmes, products) |
| A 429 | a rate limit (`REQ-073`) | a message with the wait time and a retry |
| A 5xx | a provider failure | a message that says the action did not complete and what to do |

**None of these exist today.** The closest is Next's default error screen, which is
outside the academy's voice and carries no next step.

---

## 2. Component map

| Need | Use | Action |
|---|---|---|
| Order table | `eshop/components/orders/OrderTable` | ✓ exists — ➕ the operator surface needs its own, with the customer and delivery columns the buyer's view does not have |
| Status control | — | ➕ **does not exist** — the operator needs a control to advance `pending → processing → shipped → delivered` |
| Detail drawer | `CartDrawer` is the pattern | ✓ a pattern, ➕ no shared drawer primitive |
| Error boundary page | — | ➕ **does not exist** — `error.tsx` / `global-error.tsx` |
| 403 / 429 / 5xx states | — | ➕ **do not exist** |
| Session expiry screen | — | ➕ **does not exist** — a session that expires mid-session must return the visitor to the guest state gracefully |
| Toast / banner | — | ❌ **no toast kit** — but a rate-limit or provider failure needs a banner; ➕ a **page-level banner** is the pattern (the contact form's form-level error) |
| CSV export | — | ➕ does not exist |
| Confirmation dialog (destructive) | — | ➕ does not exist — ➕ the status advance is not destructive, but a **status rollback** would be |
| Sign-out control | — | ➕ does not exist (`REQ-032`, owned by FEAT-04) |
| Error monitoring | — | ➕ does not exist (`REQ-086`) |

---

## 3. Interaction & state design — the required logic

| Story | Trigger | State | UI | Copy (Arabic) |
|---|---|---|---|---|
| `US-O-001` | the operator opens the orders list | `content` | the orders with their status | `GH-103128` · `قيد المعالجة` |
| `US-O-001` | changing a status | `saving` → `saved` | the row's status updates; the buyer's tracking view updates | `تم تحديث حالة الطلب` |
| `US-O-001` | the status change fails | `error` | the row shows the previous status and an inline message | `تعذّر تحديث الحالة. حاول مجددًا.` |
| `US-O-002` | — | — | invisible — the guarantee is that no secret is in the repository | — |
| `US-O-003` | the backup schedule runs | invisible | — | — |
| `US-O-004` | a server error occurs | invisible to the user; visible to the operator | the operator receives an alert | — |
| `US-X-017` | a direct unauthorised request | `refused` | a 403 with the next step | `لا تملك صلاحية الوصول إلى هذه المحاضرة.` + the enrolment CTA |
| `US-X-019` | any response | `secured` | the security headers are present; a cross-site write is refused | — |

**The required logic is refusal, not success.** Most of this unit's UX is about what
happens when the server says no:

| Refusal | The visitor must learn | The visitor must be able to do |
|---|---|---|
| No entitlement (`REQ-074`) | which lesson is locked, and that access is a thing they can obtain | sign up, or request enrolment |
| Session expired | that they must sign in again | sign in, and **return to where they were** |
| Rate limited (`REQ-073`) | how long to wait | wait, then retry |
| Provider down (payment, e-mail) | that **nothing was charged / nothing was sent** | retry safely |
| Validation refused | which field | fix the field |

**The "return to where they were" rule matters.** If a session expires on the watch
page, the visitor must land back on that lesson — not on the home page. That needs the
current location in the URL (already true for the watch page's `?lesson=` once it
exists) and a redirect that preserves it.

---

## 4. The four error places

| Place | When | What shows |
|---|---|---|
| Field | a server-side validation error | the field error, mapped from the server's typed error to the field |
| Form | the whole request is refused | a form-level summary with the next step |
| Section | one panel of the operator surface fails | the panel's own error, with a retry — the rest of the table stays |
| Page | an uncaught error | `error.tsx` — a designed fallback, never Next's default screen |
| Global | a root-layout error | `global-error.tsx` — a self-contained page |
| Page | the operator is not signed in, or is not staff | ➕ **a 403 with a sign-in path** — the operator surface must not leak its existence |

**The typed error contract.** The server must return errors the client can place:
`validation` (with a field map) · `authorisation` · `notFound` · `rateLimited` (with a
retry-after) · `provider` (with a safe message) · `unknown`. The client's four error
places map onto it one-to-one. This is the closed taxonomy `INT-023` asks for, and it is
the seam between FEAT-11 and every other unit.

---

## 5. Persona behaviour

| Story | Guest | Signed-in student | Operator |
|---|---|---|---|
| `US-X-017` | a direct request is refused | a direct request is refused unless entitled | n/a |
| `US-X-019` | every response carries the headers | the same | the same |
| `US-O-001` | n/a | n/a | lists and advances the orders |
| `US-O-002` | invisible | invisible | the guarantee |
| `US-O-003` | invisible | invisible | the guarantee |
| `US-O-004` | invisible | invisible | the alert |

**The operator is the only persona with a new surface.** Every other persona's change
is a refusal, not a new screen.

---

## 6. Accessibility checklist

| Rule | Status | Note |
|---|---|---|
| The operator table is a real `<table>` with `<th scope>` | ➕ | ➕ the guideline prefers semantic HTML over ARIA; a data table must be a table |
| The status filter is a group with an accessible name | ➕ | `role="group"` + `aria-label` |
| The status control is labelled per row | ➕ | `aria-label="تغيير حالة الطلب GH-103128"` |
| The status change is announced | ➕ | `role="status"` + `aria-live="polite"` — the buyer's view changes too |
| The detail drawer | ➕ | `role="dialog"`, a focus trap, `Escape`, `overscroll-behavior: contain` |
| The destructive confirmation | ➕ | ➕ a status rollback needs one; a forward advance does not |
| The CSV export | ➕ | a labelled button, not an icon-only one |
| Focus visible | ✓ | the shared ring |
| The 403 / 429 / 5xx pages | ➕ | each needs a heading, a next step and a focus target |
| Error messages include a fix | ➕ | `تعذّر تحديث الحالة. حاول مجددًا.` ✓ — ➕ each refusal message must say what to do |
| No user enumeration | ➕ | the throttled message must be identical for a valid and an invalid account (`US-X-016`) |
| The error boundary preserves the layout | ➕ | `error.tsx` keeps the navbar; `global-error.tsx` replaces it |
| Copy: active voice | ➕ | `تم تحديث حالة الطلب` ✓ |
| Numerals | ➕ | the order numbers and totals must use `Intl.NumberFormat` |
| Touch targets | ➕ | the table's action buttons |
| `touch-action: manipulation` | ➕ | not set in the app |
| Safe areas | ➕ | the operator surface is desktop-first, but the table must not break on a phone |
| The operator surface is keyboard-complete | ➕ | a data table without keyboard row navigation is unusable for a power user |
| The session expiry screen | ➕ | ➕ it must not lose the visitor's place |

---

## 7. Motion & theming

| Element | Motion | Reduced-motion |
|---|---|---|
| The order row's status change | `background-color` | stops |
| The detail drawer | `transform` (slide from the inline-end) | ➕ must stop |
| The error boundary's appearance | none — ➕ **an error page must not animate in**; it should be immediate | n/a |
| The alert (operator) | n/a — it is an email/SMS/webhook | n/a |

**Theming.** The operator surface uses the same tokens as the rest of the product —
`bg-surface-card`, `border-divider`, `shadow-elevation-1`, and the accent pair for the
active status chip. The error pages use `bg-surface-page` with `text-ink` and a
`role="alert"` region for the message.

---

## 8. Copy & content

- The order statuses are the academy's own: `قيد المعالجة` · `تم الشحن` · `تم التسليم` —
  the same strings the buyer's tracking view uses (`FEAT-06`).
- The refusals must state the next step, not just the problem:
  - `لا تملك صلاحية الوصول إلى هذه المحاضرة.` + `أنشئ حسابًا` / `طلب الالتحاق`
  - `انتهت جلستك. سجّل الدخول للمتابعة.` + `تسجيل الدخول`
  - `تم تجاوز عدد المحاولات المسموح بها. حاول بعد 00:45.`
  - `تعذّر الدفع. لم يتم خصم أي مبلغ.`
- The operator's actions are specific: `تغيير الحالة` — not `حفظ`.
- Loading strings end with `…`: `جارٍ تحميل الطلبات…`.
- The e-mail templates (OTP, acknowledgement, order confirmation, password reset) are
  **new copy** and must be approved by the content owner — they are the academy's voice
  in a channel nobody has reviewed yet (`INT-005`).

---

## 9. Edge cases & failure modes

| Case | Design |
|---|---|
| The session expires mid-form | the submission is refused, the data is preserved locally, and the user is returned to the page after signing in |
| The session expires on the watch page | the visitor returns to the same lesson (`?lesson=`) |
| A rate limit is hit on sign-in | the message shows the remaining wait; the button stays disabled until it elapses |
| The payment provider is down | the cart is intact; the message says nothing was charged |
| The e-mail provider is down | the OTP is not sent; the message says to try again — and the code is **not** silently accepted |
| The database is down | the 5xx page; ➕ it must not leak a driver or a table name |
| The operator is signed in but not `staff` | a 403 — ➕ the orders table must not be reachable at all |
| Two operators change the same order | the second write must not silently overwrite the first — ➕ an optimistic-concurrency check on the status version |
| An order has 30 items | the table cell truncates with a count; the drawer lists them all |
| The operator has 5 000 orders | ➕ the list needs a server-side filter and pagination, not a client-side array |
| A customer name is 100 characters | `truncate` + `title` |
| A customer's note contains a URL | `break-words` — never a horizontal scrollbar |
| An error occurs while the order drawer is open | the drawer's error state, not a full-page error |

---

## 10. Open design questions

| # | Question | Blocked by |
|---|---|---|
| 1 | Where does the operator surface live — `/admin`, a separate host, or a third-party tool? | `INT-029` |
| 2 | What is the status control — a select, a stepper, or a set of buttons? | `INT-029` |
| 3 | Should the operator surface be Arabic-only, or bilingual? | `INT-013` |
| 4 | Does the operator need to export orders, and in what format? | `INT-029` |
| 5 | What does the session-expiry screen look like, and how does it preserve the visitor's place? | `INT-005` |
| 6 | Do the e-mail templates get a visual proof like the product surfaces? | `INT-009` |
| 7 | Should the error pages be branded with the academy's identity, or deliberately minimal? | `INT-012` |
