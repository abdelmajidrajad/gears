# DESIGN — FEAT-06 E-shop

**Unit:** `FEAT-06` · **Directory:** `plans/requirements/FEAT-06-eshop/`
**Requirements:** `REQ-043`…`052`, `REQ-075`, `REQ-078`, `REQ-081` · **Stories:** `US-P1-022`…`024`, `032`, `US-P2-013`, `014`, `US-X-009`…`011`, `014`
**Design system:** `src/app/globals.css` · `src/app/typescale.css` · `src/components/{Button,Input}`
**Rules applied:** Web Interface Guidelines — forms, drawers and modals (`overscroll-behavior`), touch & interaction, navigation & state (URL-driven filters), content handling, images, performance, safe areas, copy, theming.

> The shop is the only surface that takes money. Its design has two hard rules:
> **the cart must never lose an item**, and **the total must never be computed by the
> client alone**.

---

## 1. Screens & layout

### 1.1 `/shop` — the catalogue

```
┌──────────────────────────────────────────────────────────────┐
│ [PageHero: shop title · item count]                          │
├───────────────┬──────────────────────────────────────────────┤
│ FILTERS       │  PRODUCT GRID                                │
│ [category ▾] │  ┌────────┐ ┌────────┐ ┌────────┐             │
│ [price ▾]     │  │ image  │ │ image  │ │ image  │             │
│ [rating ▾]    │  │ title  │ │ title  │ │ title  │             │
│ [discount ▾]  │  │ price  │ │ price  │ │ price  │             │
│ [sort ▾]      │  │ ★ 4.8  │ │ ★ 4.6  │ │ ★ 5.0  │             │
│               │  │ [♡]     │ │ [♡]     │ │ [♡]     │             │
│               │  └────────┘ └────────┘ └────────┘             │
└───────────────┴──────────────────────────────────────────────┘
```

### 1.2 `/shop/product/[id]` — the product

```
┌──────────────────────────────────────────────────────────────┐
│ [large image]      product title (Ar)          [♡ wishlist]   │
│ [thumb][thumb][thumb]  product title (En)                    │
│                       ★ 4.8 (12 تقييمًا) · 340 مشاهدة       │
│                       25 ر.س   ~~30 ر.س~~  -17%             │
│                       [ أضف إلى السلة ]                     │
├──────────────────────────────────────────────────────────────┤
│  الوصف  |  المميزات  |  التقييمات  ← tabs                     │
├──────────────────────────────────────────────────────────────┤
│  tab panel: description / feature list / reviews with replies│
├──────────────────────────────────────────────────────────────┤
│  منتجات ذات صلة  (related products)                          │
└──────────────────────────────────────────────────────────────┘
```

### 1.3 The cart drawer — a fixed overlay on every shop page

```
┌──────────────────────────────────────────────────────────────┐
│  (page behind, dimmed)                                       │
│  ┌──────────────────────────────┐                            │
│  │ السلة                    ✕    │  ← slides from inline-end  │
│  │ ┌──────────────────────────┐ │                            │
│  │ │ image  title      25 ر.س │ │                            │
│  │ │        [- 1 +]   [🗑]    │ │                            │
│  │ └──────────────────────────┘ │                            │
│  │ المجموع: 50 ر.س              │                            │
│  │ [       إتمام الطلب        ] │                            │
│  └──────────────────────────────┘                            │
└──────────────────────────────────────────────────────────────┘
```

### 1.4 `/shop/checkout`

```
┌────────────────────────────────┬─────────────────────────────┐
│  DELIVERY FORM                 │  ORDER SUMMARY              │
│  الاسم                        │  items × N                   │
│  رقم الهاتف                   │  ─────────                   │
│  تيليجرام (اختياري)           │  المجموع: 50 ر.س             │
│  المدينة                      │  الشحن: 0 ر.س                │
│  العنوان                      │  الإجمالي: 50 ر.س            │
│  ملاحظات                      │                             │
│  [       تأكيد الطلب          ] │                             │
└────────────────────────────────┴─────────────────────────────┘
```

### 1.5 `/shop/orders` — a redirect

`redirect('/profile?tab=orders')`. **No screen of its own.** The orders live in
FEAT-05's dashboard; this route exists only for the old link.

---

## 2. Component map

| Need | Use | Action |
|---|---|---|
| Product card | `eshop/components/shop/ProductCard` | ✓ exists |
| Filter sidebar | `eshop/components/shop/FilterSidebar` | ✓ exists — ➕ the filters should be in the URL (`INT-012`, and the guideline's "URL reflects state") |
| Cart drawer | `eshop/components/shared/CartDrawer` | ✓ exists — ➕ needs `overscroll-behavior: contain`, a focus trap, `Escape`, and `role="dialog"` |
| Cart trigger | `CartTrigger` + `FloatingCartButton` | ✓ exists — ➕ the floating button needs a safe-area inset and a visible label |
| Quantity stepper | inside the drawer | ✓ exists — ➕ the buttons must be real `<button>`s with `aria-label` |
| Wishlist toggle | the heart on the card | ✓ exists — ➕ needs `aria-pressed` |
| Product gallery | `ProductPage` | ✓ exists |
| Reviews | `eshop/components/product/ReviewSection` | ✓ exists |
| Delivery form | `eshop/components/checkout/DeliveryForm` | ✓ exists |
| Order summary | `eshop/components/checkout/OrderSummary` | ✓ exists |
| Order table | `eshop/components/orders/OrderTable` | ✓ exists — ➕ duplicates the profile's orders panel |
| Tracking modal | `eshop/components/orders/TrackingModal` | ✓ exists — ➕ no shared dialog primitive |
| Mobile shop nav | `MobileShopNav` | ✓ exists — ➕ the only element with a safe-area inset |
| Empty cart | `CheckoutPage`'s empty state | ✓ exists |
| Product 404 | `app/shop/product/[id]/not-found.tsx` | ✓ exists |
| **Payment step** | — | ➕ **does not exist** — `REQ-078` |
| **Order failure state** | — | ➕ **does not exist** — a failed payment leaves the cart intact with a message |
| Toast | — | ❌ none — the cart drawer and the checkout report inline |

---

## 3. Interaction & state design — the required logic

| Story | Trigger | State | UI | Copy (Arabic) |
|---|---|---|---|---|
| `US-P1-022` | page render / filter | `filtered` | the grid narrows; the count updates | `12 منتج` |
| `US-P1-023` | page render | `content` | gallery, description, features, reviews, related | `الوصف` · `المميزات` · `التقييمات` · `منتجات ذات صلة` |
| `US-P1-024` | toggling the heart | `saved` | the heart fills; the state persists | `أضف إلى المفضلة` / `إزالة من المفضلة` |
| `US-X-009` | any cart change | `cart` | the drawer updates; the badge count changes; the cart survives a reload | `السلة` · `المجموع: 50 ر.س` |
| `US-P1-032` | the payment step | `paying` → `paid` / `failed` | the order is confirmed **only** after a verified payment; a failure keeps the cart | `جارٍ الدفع…` · `فشل الدفع. لم يتم خصم أي مبلغ.` |
| `US-P2-013` | submitting the form | `submitting` | the button spins; the fields are validated | `تأكيد الطلب` |
| `US-P2-014` | a successful order | `confirmed` | the confirmation replaces the form; the cart is emptied | `تم استلام طلبك` · `رقم الطلب: GH-103128` |
| `US-X-010` | the orders tab | `content` | the orders with status; a tracking modal opens | `تتبّع الطلب` |
| `US-X-011` | the product page | `content` | the related products and the average rating | `متوسط التقييم: 4.7` |
| `US-X-014` | signing in | `merged` | the anonymous cart is merged into the account | — |

**The cart is the required logic of this unit.** Three rules:
1. **The drawer is the only cart surface** — the badge, the trigger and the floating
   button all open the same drawer. Do not build a second cart page.
2. **The quantity stepper never allows 0** — `0` means remove, which is a different
   action and needs its own affordance.
3. **The total is provisional until the server computes it** (`REQ-078`) — the summary
   must be labelled as the server's figure once it exists.

---

## 4. The four error places

| Place | When | What shows |
|---|---|---|
| Field | the delivery form's fields | the field message, `aria-invalid` + `aria-describedby` |
| Form | the delivery form is refused | a summary above the fields, `role="alert"` |
| Section | the product page's reviews fail | ➕ **no section error** — the rest of the page must still render |
| Page | an unknown product id | the branded product 404 |
| Page | the cart is empty at checkout | the empty-cart screen with a link back to the shop |
| Drawer | the cart write fails | ➕ **missing** — the item must stay in the drawer with an inline message |
| Drawer | the payment fails | ➕ **missing** — the cart stays intact |

**The empty cart is not an error** — it is a normal state with a next step
(`تصفّح المتجر`).

---

## 5. Persona behaviour

| Story | Guest | Signed-in student | Operator |
|---|---|---|---|
| `US-P1-022`, `US-P1-023`, `US-X-011` | identical | identical | n/a |
| `US-P1-024` | the wishlist is **in this browser** | the wishlist is **in this browser** | n/a |
| `US-X-009` | the cart is **in this browser** | the cart is **in this browser** | n/a |
| `US-X-014` | n/a | the anonymous cart merges into the account | n/a |
| `US-P2-013`, `US-P2-014`, `US-P1-032` | a guest may order — no account required | identical | n/a |
| `US-X-010` | the buyer sees their own orders | identical | `US-O-001` — the operator advances the status |
| `US-X-010` | the order list is **in memory** — lost on reload | identical | n/a |

**Today the guest and the signed-in student get exactly the same shop.** The plan's
`REQ-081` is the first difference: the cart becomes account-scoped.

---

## 6. Accessibility checklist

| Rule | Status | Note |
|---|---|---|
| Form controls labelled | ➕ | the delivery form's fields need labels |
| `autocomplete` on the delivery fields | ➕ | `name`, `tel`, `street-address`, `address-level2` |
| Correct `type` / `inputmode` | ➕ | `type="tel"` + `inputMode="tel"` |
| Never block paste | ✓ | keep it that way |
| Focus the first error on submit | ➕ | missing |
| Submit stays enabled until the request starts | ✓ | the button spins during `submitting` |
| Placeholders end with `…` | ➕ | ➕ e.g. `العنوان بالتفصيل…` |
| Drawer: `role="dialog"`, focus trap, `Escape`, `overscroll-behavior: contain` | ➕ | **none of the four exist** on `CartDrawer` |
| The drawer's background must not scroll | ➕ | ➕ the page behind should be `inert` or `overflow: hidden` while it is open |
| Icon-only buttons need `aria-label` | ➕ | the heart, the trash, the stepper buttons, the drawer's close |
| The wishlist toggle needs `aria-pressed` | ➕ | |
| The quantity stepper is a group with a value | ➕ | `role="group"` + `aria-label="الكمية"` + a live region for the count |
| The cart badge announces its count | ➕ | `aria-label="السلة — 3 منتجات"` |
| Images need `alt` | ✓ | each product has an image; ➕ confirm the alt is the product title, not empty |
| Images need explicit dimensions | ✓ | `next/image` |
| Above-fold images `priority` | ➕ | the first row of the grid |
| Long product titles | ➕ | `line-clamp-2` + `min-w-0` |
| Prices: `tabular-nums` | ➕ | the price column must not jitter as the quantity changes |
| Prices via `Intl.NumberFormat` | ✓ | `formatPrice` — ➕ confirm it uses `Intl`, not string concatenation |
| Currency | ⚠️ | the prices are `ر.س` — ➕ the currency symbol and its position must be locale-correct and consistent |
| Ratings announced | ➕ | `★ 4.8` needs `aria-label="التقييم 4.8 من 5"` and the review count separately |
| Filters: the URL reflects the state | ➕ | **not implemented** — the guideline requires it |
| The filter controls are labelled | ➕ | the sidebar's sections need headings and labels |
| `aria-live` for the result count | ➕ | the count changes as filters change — it must be announced politely |
| Hover states | ✓ | the cards and the buttons have `hover:` variants |
| Touch targets | ➕ | the stepper and the heart must clear 44 px |
| `touch-action: manipulation` | ➕ | not set in the app |
| `-webkit-tap-highlight-color` | ➕ | not set in the app |
| Safe areas | ⚠️ | **only** `MobileShopNav` has a bottom inset; the floating cart button and the drawer do not |
| `overscroll-behavior` on the drawer body | ➕ | missing |
| Destructive actions | ➕ | removing a cart item needs an undo or a confirm — the guideline forbids immediate destruction |
| Empty states | ✓ | the empty cart has one; ➕ the grid needs one for "no product matches" |
| Copy: specific labels | ✓ | `إتمام الطلب` ✓ — ➕ `تابع` ✗ is the anti-pattern |
| Error messages include a fix | ➕ | `فشل الدفع. لم يتم خصم أي مبلغ.` ✓ states the outcome and the next step |
| Locale: `translate="no"` | ➕ | product titles |
| Hydration safety | ✓ | the count comes from a module constant |

---

## 7. Motion & theming

| Element | Motion | Reduced-motion |
|---|---|---|
| Drawer open | `transform` (slide from the inline-end) | ➕ must stop |
| Drawer backdrop | `opacity` | stops |
| Cart badge | a scale pop on change | ➕ must stop |
| Card hover | `transform` + `shadow` | stops |
| Quantity stepper | `background-color` | stops |

**Theming.** Cards use `bg-surface-card` + `border-divider` + `shadow-elevation-1`; the
"add to cart" button uses `bg-accent-green` with `text-brand-indigo`; the discount badge
uses the accent pair. The drawer's backdrop is `bg-black/40` — a fixed overlay, so its
foreground must use fixed-contrast tokens.

---

## 8. Copy & content

- The product titles are Arabic and English in the data; **the Arabic renders** — ➕
  decide whether the English is a secondary line or is dropped (`INT-013`).
- The prices use `ر.س`. ➕ use `Intl.NumberFormat('ar-EG', { style: 'currency' })` so
  the symbol placement is right.
- The shipping rule is copy: `شحن مجاني للطلبات فوق 50 ر.س` above the threshold,
  `رسوم الشحن: 5 ر.س` below.
- The empty cart reads `السلة فارغة` + `أضف منتجات إلى السلة قبل إتمام الطلب.` + the
  link `تصفّح المتجر`.
- The confirmation reads `تم استلام طلبك` + `رقم الطلب: <id>` + `سيتم التواصل معك قريبًا
  لتأكيد التوصيل.`
- The shop's copy is **inline in the components** — ➕ it should move to a
  `labels.ts` like the profile and the programmes (`INT-025`).

---

## 9. Edge cases & failure modes

| Case | Design |
|---|---|
| The cart is empty at checkout | the empty-cart screen — never a broken form |
| The quantity reaches 0 | the item is removed with an undo, not silently |
| The product id does not resolve | the branded product 404 |
| The product has no discount | the badge and the struck-through price are omitted entirely |
| The product has no reviews | an `EmptyState` in the reviews tab, not an empty list |
| A review has a very long body | `break-words`; reviews are user content — anticipate short, average and very long |
| A review has replies | the reply is nested with a visible hierarchy |
| The shipping threshold is exactly 50 | the boundary is inclusive — the rule must be written once |
| The total and the shipping disagree | the server's figure wins (`REQ-078`) |
| The payment fails | the cart survives; the failure is stated; the buyer can retry |
| The browser storage is disabled | the cart works in memory for the session and says so once |
| A very long city or address | `break-words`; the field has a `maxLength` |
| The drawer is open and the viewport shrinks | ➕ the drawer must not trap the page behind it |

---

## 10. Open design questions

| # | Question | Blocked by |
|---|---|---|
| 1 | Should the filters live in the URL? (The guideline says yes; the profile's `?tab=` already does.) | a decision, not a blocker |
| 2 | Where does the payment step sit — inside the checkout form, or as its own screen? | `INT-004` |
| 3 | Does the cart drawer need to become a full page on small screens? | `INT-012` |
| 4 | Should removing a cart item use an undo toast, or a confirm? (There is no toast kit.) | `INT-023` |
| 5 | Should the product page's tabs be addressable (`?tab=`)? | a decision, not a blocker |
| 6 | Is the shop copy moved into a `labels.ts` in this plan's scope, or left inline? | `INT-025` |
