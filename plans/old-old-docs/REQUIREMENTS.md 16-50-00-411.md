# FEAT-06 — E-shop

**Unit:** `FEAT-06` · **Directory:** `plans/requirements/FEAT-06-eshop/`
**Pages owned:** 5 · **Requirements:** 13 · **Stories:** 10 · **Layer:** `FE` (frontend, as built) + `BE` (3 requirements)
**Derived from:** `plans/phase-1/REQUIREMENTS.md` §9 (FEAT-06) · `plans/phase-2/USER-STORIES.md` §2.2 · `plans/phase-3/TECHNICAL-SPEC.md` §3.3 · `plans/phase-3/DATABASE-DESIGN.md` §3.5–§3.6 · `plans/phase-5/VERIFICATION-REPORT.md` §2.2–§2.3

> The **requirement file for this unit**. This feature has **no `pages/` folder** — its
> screens live under `components/{shop,checkout,product,orders}/`. It is the one feature
> whose entry points are not `/features/<f>/pages/`. **No implemented code changes.**

## Pages owned

| Address | Route file | Renders | Rendering |
|---|---|---|---|
| `/shop` | `src/app/shop/page.tsx` | `src/features/eshop/components/shop/ShopPage.tsx` | server shell → client; `app/shop/layout.tsx` mounts `EshopProvider` → `CartDrawerProvider` |
| `/shop/product/[id]` | `src/app/shop/product/[id]/page.tsx` | `src/features/eshop/components/product/ProductPage.tsx` | **async server**, `generateStaticParams`, `generateMetadata` |
| `/shop/product/[id]` (404) | `src/app/shop/product/[id]/not-found.tsx` | inline | the branded product 404 |
| `/shop/checkout` | `src/app/shop/checkout/page.tsx` | `src/features/eshop/components/checkout/CheckoutPage.tsx` | server shell → client |
| `/shop/orders` | `src/app/shop/orders/page.tsx` | — | `redirect('/profile?tab=orders')` — the orders live on FEAT-05's page |

## Requirements

| ID | Statement | Layer | Pri | Personas | Story | Status |
|---|---|---|---|---|---|---|
| REQ-043 | `/shop` lists every product with category, price, rating and discount filters and a sort | FE | P0 | P1, P2 | US-P1-022 | Approved |
| REQ-044 | A product page shows the product's images, description, features, rating and reviews | FE | P0 | P1, P2 | US-P1-023 | Approved |
| REQ-045 | A visitor adds, removes, re-quantities and clears cart items, and the cart survives a reload | FE | P0 | P1, P2 | US-X-009 | Approved |
| REQ-046 | A visitor adds and removes products from a wishlist that survives a reload | FE | P1 | P1, P2 | US-P1-024 | Approved |
| REQ-047 | Checkout collects the delivery name, phone, optional Telegram handle, city, address and notes | FE | P0 | P1, P2 | US-P2-013 | Approved |
| REQ-048 | Placing an order shows a confirmation with an order number | FE | P0 | P1, P2 | US-P2-014 | Approved |
| REQ-049 | Order history lists orders with status, total and a tracking view | FE | P0 | P1, P2 | US-X-010 | Approved |
| REQ-050 | Shipping is free above the threshold and costs a fixed fee below it | FE | P1 | P1, P2 | US-X-010 | Approved |
| REQ-051 | A product page shows related products and the average rating | FE | P2 | P1, P2 | US-X-011 | Approved |
| REQ-052 | A placed order survives a reload | **BE** | P0 | P1, P2 | US-P2-019 | **Planned** |
| REQ-075 | A placed order is persisted in the database with its items, totals, delivery details and status history | **BE** | P0 | P1, P2 | US-P2-019 | **Planned** |
| REQ-078 | The order total is captured through a payment provider, and the order is confirmed only on a verified payment — provider undecided (`INT-004`) | **BE** | P1 | P1, P2 | US-P1-032 | **Planned** |
| REQ-081 | An anonymous visitor's cart and wishlist are merged into their account on sign-in, then keyed by account, not by browser | **BE** | P1 | P1, P2 | US-X-014 | **Planned** |

## Data owned

| Table | What it holds | Requirement | Story |
|---|---|---|---|
| `orders` | `id` (`GH-xxxxxx`), `user_id?` (**nullable** — a guest may order), the delivery fields, `subtotal`, `shipping_fee`, `total` (a generated column), `currency`, `status` (the enum), `payment_ref?` | `REQ-047`, `048`, `052`, `075`, `078` | `US-P2-013`, `US-P2-014`, `US-P2-019`, `US-P1-032` |
| `order_items` | `(order_id, product_id)`, a **copy** of the title and price, `qty` | `REQ-045`, `REQ-075` | `US-X-009`, `US-P2-019` |

Full definitions: `plans/phase-3/DATABASE-DESIGN.md` §3.5–§3.6.
**The cart is not a table** — it is a live, unsigned-in collection that merges into the
account at sign-in (`REQ-081`) and becomes `order_items` only when an order is placed.

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ✅ 13/13 |
| Every story maps to a page this unit owns | ✅ 10/10 — `/shop/orders` redirects to FEAT-05's page, which these stories also cover |
| Uncovered pages | none |
| Orphan stories | none |
| Database tables owned | ✅ 2 — `orders`, `order_items` |

## Cross-feature awareness

| This unit | Touches | The sibling stories it must stay consistent with |
|---|---|---|
| `US-P1-022` (the catalogue) | **FEAT-10 Content pipeline** | `US-X-012` — the product data has one source |
| `US-P1-023` (product detail) | **FEAT-09**, **FEAT-11** | `US-X-013`, `US-X-019` — the product page is a public, shareable surface |
| `US-P1-024` (wishlist) | **FEAT-05 Profile** | `US-P2-010` — the profile has a *course* wishlist; this is the *product* one. Same word, two stores |
| `US-X-009` (the cart) | **FEAT-04 Authentication** | `US-X-014` — the reload behaviour changes when the cart becomes account-scoped |
| `US-P2-013` (delivery form) | **FEAT-11** | `US-P1-032` — the payment step sits after the form and shares its state |
| `US-P2-014` (confirmation) | **FEAT-05**, **FEAT-11** | `US-P2-019` (the order must survive a reload), `US-O-001` (the operator who advances the status) |
| `US-X-010` (order history + shipping) | **FEAT-05 Profile** | `US-P2-011` — the history is rendered on the profile page, not here |
| `US-X-011` (related products) | — | — |
| `US-X-014` (cart merge) | **FEAT-04** | `US-P2-003` — the merge happens at the moment the session is written |
| `US-P1-032` (payment) | **FEAT-11** | `US-O-004` — a failed payment must be caught and reported, not swallowed |

**Inbound:** FEAT-01 links to the shop; FEAT-04 triggers the cart merge; FEAT-05
renders this unit's orders.

## Where to read next

- `SPECIFICATION.md` — the technical specification
- `USER-STORIES.md` — this unit's 10 stories plus the awareness table
- `DESIGN.md` — the UI/UX design
- `../../phase-3/DATABASE-DESIGN.md` §3.5–§3.6 — the two tables this unit owns
- `../../phase-1/REQUIREMENTS.md` §9 · `../../phase-2/USER-STORIES.md` §2.5.1 · `../../phase-5/VERIFICATION-REPORT.md` §2.2
