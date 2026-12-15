# SPEC-06 — FEAT-06 E-shop

**Purpose.** Sell the academy's books and study kits, take payment, and let a buyer
follow the order — and, once the backend lands, keep the order and the cart on the
server rather than in the browser.
**Layer:** `FE` (frontend, as built) + `BE` (order store, payment, cart merge)
**Requirements:** `REQ-043`…`052`, `REQ-075`, `REQ-078`, `REQ-081`

## 1. Entry points & access

| Address | Persona access | Rendering | Notes |
|---|---|---|---|
| `/shop` | Public — **no account is required to browse or to order** | server shell → client; `app/shop/layout.tsx` mounts `EshopProvider` → `CartDrawerProvider` | The providers scope the whole segment |
| `/shop/product/[id]` | Public | **async server** (`generateStaticParams`, `generateMetadata`) | `notFound()` on an unknown id |
| `/shop/product/[id]` (404) | Public | `not-found.tsx` | The branded product 404 |
| `/shop/checkout` | Public | server shell → client | The empty-cart screen is the guard |
| `/shop/orders` | Public | server | `redirect('/profile?tab=orders')` — the history itself lives on FEAT-05's page |

## 2. Data & domain model

| Type | Source | Notes |
|---|---|---|
| `Product` | `src/features/eshop/types/index.ts` | `id, titleAr, titleEn, category ('books'\|'kits'), price, oldPrice, discountPercent, discountBadge, rating, views, date, isFree, keywords, image, descAr, descEn, featuresAr?, featuresEn?` |
| `CartItem` | same | `id, titleAr, titleEn, price, qty, image` — carries **its own copy** of the title and price, so the cart does not re-read the catalogue |
| `Order` | same | `id, clientName, phone, telegramUsername?, city, date, total, status ('pending'\|'processing'\|'shipped'\|'delivered'), items[]` |
| `Review` | `eshop/data/reviews.ts` | `id, productId, author, date, rating, text, votes, replies[]` — 12 reviews + 2 replies |
| `OrderStatus` | `eshop/types/index.ts` | The four statuses an operator must be able to advance |

Records: **12 products**, **7 mock orders**, **12 reviews**.

**Domain functions** (`eshop/data/lookup.ts`, `eshop/lib/format.ts`):
`getProductById`, `getRelatedProducts`, `getReviewsByProduct`, `getAverageRating`,
`SHIPPING_FEE = 5`, `FREE_SHIPPING_THRESHOLD = 50`, `generateOrderId`, `formatPrice`.

**Service seam** (`eshop/services/eshopApi.ts`): `fetchProducts`, `fetchProductById`,
`fetchReviewsByProduct`, `fetchOrders` — all resolve mocks. **`submitOrderRequest()`
throws `'Order submission API not implemented'` — and is not on the checkout path.**

## 3. Server contracts

**None as built.** Planned (`REQ-075`, `REQ-078`, `REQ-081`):

| Contract | Purpose |
|---|---|
| `POST /api/orders` | create the order from the cart; apply the shipping rule; compute the total **server-side** |
| `POST /api/orders/:id/pay` | hand the total to the payment provider and confirm only on a verified payment (`REQ-078`) |
| `GET /api/orders` | the buyer's orders, account-scoped |
| `POST /api/cart/merge` | merge the anonymous cart and wishlist into the account at sign-in (`REQ-081`) |
| `POST /api/admin/orders/:id/status` | the operator advances the status (`REQ-087`, owned by FEAT-11) |

**The total must never be trusted from the client.** The cart carries its own prices
today; server-side, the total is recomputed from the catalogue.

## 4. Session & entitlement

**As built:** none. The shop is fully public — a visitor can order without an account.
The cart is keyed by `localStorage['gheras_cart']` — **by browser, not by account**.

**Planned** (`REQ-081`): the cart and wishlist merge into the account at sign-in and are
keyed by the account thereafter. An order placed as a guest is claimed by the account
when one is created, or remains reachable by its order number.

## 5. Integration contracts

**None as built.** Planned:

| Contract | Mechanism | Notes |
|---|---|---|
| Payment | A provider (Stripe / Tap / others) — `INT-004` | The order is confirmed **only** on a verified payment; a failed payment leaves the cart intact |
| Order notification | E-mail — the platform's provider | The buyer gets a confirmation; the operator is alerted to a new order |

## 6. State model

| State | Where | Shape |
|---|---|---|
| Cart + wishlist | `EshopContext` | `cart`, `wishlist`, `cartTotal`, `add/remove/update/clear` — persisted to `gheras_cart` / `gheras_wishlist` |
| Drawer | `CartDrawerContext` | `open` / `close` |
| Orders | `useOrders` | `useState(MOCK_ORDERS)` — **in component state; lost on reload**. `submitOrder` prepends a `pending` order |
| Filters, sort | `useProducts` | in-memory filter over the loaded array |
| Checkout state | `CheckoutPage` | `submitting`, `orderId` — the confirmation replaces the form |

## 7. Content & copy sources

| What | Source |
|---|---|
| The 12 products | `src/features/eshop/data/products.ts` — real product data (Arabic and English titles) |
| The 7 mock orders | `src/features/eshop/data/mockOrders.ts` |
| The reviews | `src/features/eshop/data/reviews.ts` |
| Money and date formatting | `src/features/eshop/lib/format.ts` |
| The shop's UI copy | **Inline** in the components — this feature has no `labels.ts` (`INT-025`) |

## 8. Gaps & conflicts

| Gap | Impact | Intake |
|---|---|---|
| **A placed order does not survive a reload** | Orders live in component `useState`; the buyer loses the order history on refresh | `INT-007` / `REQ-052`, `REQ-075` |
| The service seam is bypassed on the only write path | `submitOrderRequest()` throws; checkout calls `useOrders()` instead — the seam is orphaned | `INT-007` |
| **No payment step** | The shop "sells" with no money changing hands | `INT-004` / `REQ-078` |
| The cart is keyed by browser | A signed-in student's cart is not theirs | `INT-008` / `REQ-081` |
| The client sends its own prices | A tampered cart could set the total | `REQ-078` (recompute server-side) |
| Nobody can advance an order status | A real order would sit at `pending` forever | `INT-029` / `REQ-087` (FEAT-11) |
| `SOCIAL_LINKS` is exported a second time here | Different name usage, different shape, 4 channels instead of 5 | `INT-025` |
| The checkout has no failure state | The only failure mode is field validation | `INT-023` |
| The shop's copy is inline | Inconsistent with `profile/labels.ts` and `programs/labels.ts` | `INT-025` |

## Cross-feature links

| Direction | What |
|---|---|
| Reads from `FEAT-04` | The sign-in that triggers the cart merge (`US-X-014`) |
| Feeds `FEAT-05` | The orders the profile's orders tab lists (`US-P2-011`, `US-P2-019`) |
| Reached from `FEAT-01` | The header's "المتجر" link |
| Will consume `FEAT-11` | The order store, the payment capture, the operator status endpoint |
| Consumes `FEAT-09` | Tokens and both theme axes; the safe-area inset on the mobile shop nav |
