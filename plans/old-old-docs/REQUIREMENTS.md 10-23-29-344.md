# FEAT-06 — E-shop

**Unit:** `FEAT-06` · **Directory:** `plans/requirements/FEAT-06-eshop/`
**Pages owned:** 5 · **Requirements:** 13 · **Stories:** 10 · **Layer:** `FE` (frontend, as built) + `BE` (3 requirements)

> This is the **requirement file for this unit**. The catalogue rows below mirror
> `plans/phase-1/REQUIREMENTS.md` §9 (FEAT-06) plus the three backend requirements this
> unit owns, which that section keeps authoritative for the global ID set.

## Pages owned

| Address | Route file | Renders | Rendering |
|---|---|---|---|
| `/shop` | `src/app/shop/page.tsx` | `src/features/eshop/components/shop/ShopPage.tsx` | server shell → client; the **layout** mounts `EshopProvider` → `CartDrawerProvider` |
| `/shop/product/[id]` | `src/app/shop/product/[id]/page.tsx` | `src/features/eshop/components/product/ProductPage.tsx` | **async server**, `generateStaticParams`, `generateMetadata` |
| `/shop/product/[id]` (404) | `src/app/shop/product/[id]/not-found.tsx` | inline | the branded product 404 |
| `/shop/checkout` | `src/app/shop/checkout/page.tsx` | `src/features/eshop/components/checkout/CheckoutPage.tsx` | server shell → client |
| `/shop/orders` | `src/app/shop/orders/page.tsx` | — | `redirect('/profile?tab=orders')` — the orders live on the profile page |

This feature has **no `pages/` folder** — its screens live under `components/{shop,checkout,product,orders}/`.
It is the one feature whose entry points are not `/features/<f>/pages/`.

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

## Coverage

| Check | State |
|---|---|
| Every requirement maps to ≥1 story | ✅ 13/13 |
| Every story maps to a page this unit owns | ✅ 10/10 — `/shop/orders` redirects to FEAT-05's page, which this unit's stories also cover |
| Uncovered pages | none |
| Orphan stories | none |

## Sibling units

| Unit | Relationship | Where it shows up here |
|---|---|---|
| `FEAT-04` Authentication | **Triggers the cart merge** at sign-in | `US-X-014` (`REQ-081`) |
| `FEAT-05` Profile | **Hosts the order history** — `/shop/orders` redirects there | `US-X-010` → `US-P2-011` |
| `FEAT-01` Landing | The header's "المتجر" link lands here | `US-X-001` |
| `FEAT-11` Platform | Builds the order store, the payment capture and the cart merge | `REQ-052`, `075`, `078`, `081` |
| `FEAT-09` Theming | Supplies the tokens the shop chrome consumes | `US-X-013` |

## Where to read next

- `SPECIFICATION.md` — the technical specification for this unit
- `USER-STORIES.md` — this unit's 10 stories plus the cross-feature awareness table
- `../../phase-1/REQUIREMENTS.md` §9 — the catalogue rows
- `../../phase-2/USER-STORIES.md` §2.5.1 — the global story index and traceability matrix
- `../../phase-5/VERIFICATION-REPORT.md` §2 — the conformance matrix for this unit
