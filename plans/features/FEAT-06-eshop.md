# Development Plan — Gheras Academy · FEAT-06 E-shop (Next.js 16 App Router)

> **Scope.** `FEAT-06` only: the shop catalogue, product page, checkout, and the orders surfaces this feature owns. Template: `docs/development-plan-template.md`, headings and order unchanged.
> **Inputs.** INVENTORY = `.kilo/plans/1796217979258-feature-inventory.md` §6, plus the §12 rows that touch this feature. PLANS = `plans/old-old-docs/`, current generation.
> **As-built basis.** The working tree on 2026-12-13: HEAD `2115212` plus uncommitted changes (the `/shop/orders` route and the static-export configuration), listed in `FEAT-11`.
> **As-built rule.** Mounted → `Implemented`. Built but not mounted, or not implemented → `Draft` + an `INT-xxx`. `Verified` only with test evidence. Code decides as-is, PLANS decides approved intent, INVENTORY decides scope; every disagreement becomes an `INT-xxx`.

| Alias | File |
|---|---|
| PH1 / PH2 / PH3 / PH4 / PH5 / LOG | `plans/old-old-docs/`: `REQUIREMENTS.md 16-50-00-381.md` · `USER-STORIES.md 16-50-00-386.md` · `TECHNICAL-SPEC.md` · `DESIGN-SYSTEM.md 16-50-00-388.md` · `VERIFICATION-REPORT.md` · `INTAKE-LOG.md` |
| F-REQ / F-SPEC / F-US / F-DESIGN | `plans/old-old-docs/{REQUIREMENTS,SPECIFICATION,USER-STORIES,DESIGN}.md 16-50-00-411.md` |

**Interpretation / assumptions (confirm before execution):** The shop is built and mounted and sells nothing: there is no payment step, and an order placed at checkout lives only in that page's memory. This document states what the code does, what PLANS approved, and where they disagree; none of the disagreements is decided here.

**Guardrails (non-negotiable, apply to every phase)**
- Product guardrails unchanged — PH1 L69–97.
- The drawer is the only cart surface; no second cart page (F-DESIGN L128–130).
- The total must never be trusted from the client once a server exists (F-SPEC L51–52).
- No toast kit; the cart's inline pattern stays.
- An empty cart is a normal state with a next step, not an error (F-DESIGN L150–151).

**ID conventions** — PH1 L101–113. Next free when written: `INT-055`. This document raises `INT-055`…`INT-059` and no `REQ`, `US`, `FEAT`, `SPEC` or `DEC`.

---

### Phase 1 — Requirements Analysis & Specifications (the WHAT & WHY) → `phase-1/REQUIREMENTS.md`

Owning documents: PH1 and F-REQ.

*Analysis*

**1. Project overview.** The shop sells the academy's 12 books and study kits: a filterable catalogue, a product page with reviews and related products, a browser-persisted cart and wishlist, a checkout that takes delivery details and confirms an order, and an order history with a tracking view.
- **Success criterion:** `REQ-043`…`REQ-051` pass for both personas; `REQ-052`, `REQ-075`, `REQ-078`, `REQ-081` once the backend is built. None is shown to pass today (PH5 §2.1).
- **Out of scope until decided:** payment (`INT-004`); a backend inside this app (`DEC-007`, `DEC-010`).

**2. Starting point — the product as built** (PH1 L161–325)

*Entry-point inventory* (PH1 L167–198; F-REQ L13–19). No new entry point requested.

| # | Address | Purpose | Persona access | Data dependency | Rendering |
|---|---|---|---|---|---|
| 11 | `/shop` | Catalogue and filters | Public | `eshop/data/products.ts`; cart `ghiras_cart` | server shell → client; the segment layout mounts `EshopProvider` → `CartDrawerProvider` |
| 12 | `/shop/product/[id]` | Product detail | Public | `eshop/data/{products,reviews}.ts` | async server, `generateStaticParams`, `notFound()` |
| 13 | `/shop/checkout` | Delivery form and order placement | Public — **no account required** | cart from `ghiras_cart` | server shell → client |
| 14 | `/shop/orders` | No screen of its own; sends the visitor to the orders tab | Public | — | **client component calling `router.replace('/profile?tab=orders')`** — uncommitted; it was a server `redirect()` |
| 20 | `/shop/product/[id]` (404) | Branded product 404 | Public | — | `not-found.tsx` |

*Feature inventory* — INVENTORY §6 rows with as-built status.

| INV | Capability | Status | Trace | Key file |
|---|---|---|---|---|
| 6.1 | Product catalogue | Implemented | `REQ-043` · `US-P1-022` | `components/shop/ShopPage.tsx`, `ProductCard.tsx`, `data/products.ts` |
| 6.2 | Store search | Implemented | none — `INT-059` | `components/shop/ShopPage.tsx`, `hooks/useProducts.ts` |
| 6.3 | Catalogue filtering | Implemented | `REQ-043` · `US-P1-022` | `components/shop/FilterSidebar.tsx` |
| 6.4 | Catalogue sorting | Implemented | `REQ-043` | `hooks/useProducts.ts` |
| 6.5 | Empty state with reset | Implemented | none — `INT-059` | `components/shop/ShopPage.tsx` |
| 6.6 | Catalogue skeleton grid | Implemented | none — `INT-059` | `components/shared/SkeletonGrid.tsx` |
| 6.7 | Product detail page | Implemented | `REQ-044` · `US-P1-023` | `components/product/ProductPage.tsx` |
| 6.8 | Product 404 | Implemented | none — `INT-059` | `src/app/shop/product/[id]/not-found.tsx` |
| 6.9 | Static product generation | Implemented | `REQ-044` (partly) | `src/app/shop/product/[id]/page.tsx` |
| 6.10 | Add to cart | Implemented — **always one unit** | `REQ-045` | `components/product/ProductPage.tsx` L94, L100; `components/shop/ProductCard.tsx` L73 |
| 6.11 | Persistent cart and wishlist | Implemented | `REQ-045`, `REQ-046` | `context/EshopContext.tsx` L15–16, L141–164 |
| 6.12 | Cart drawer | Implemented | `REQ-045` | `components/shared/CartDrawer.tsx` |
| 6.13 | Quantity adjustment | Implemented — **minus at 1 removes the line** | `REQ-045` → `INT-058` | `components/shared/CartDrawer.tsx` L147; `context/EshopContext.tsx` L96–101 |
| 6.14 | Wishlist | Implemented | `REQ-046` · `US-P1-024` | `hooks/useWishlist.ts` |
| 6.15 | Cart badge and floating button | Implemented | none — `INT-059` | `components/shop/CartTrigger.tsx`, `FloatingCartButton.tsx` |
| 6.16 | Mobile shop navigation | Implemented | none — `INT-059` | `components/shop/MobileShopNav.tsx` |
| 6.17 | Checkout delivery form | Implemented | `REQ-047` · `US-P2-013` | `components/checkout/DeliveryForm.tsx` |
| 6.18 | Order summary panel | Implemented | `REQ-050` · `US-X-010` | `components/checkout/OrderSummary.tsx` |
| 6.19 | Order placement and confirmation | Implemented — **the order is lost on navigation** | `REQ-048` · `US-P2-014`; `INT-007` | `components/checkout/CheckoutPage.tsx` L29–58, L95–103 |
| 6.20 | Empty-cart guard | Implemented — **a screen, not a redirect** (INVENTORY corrected) | `INT-056` | `components/checkout/CheckoutPage.tsx` L60–76 |
| 6.21 | Order history table | Implemented | `REQ-049` · `US-X-010` | `components/orders/OrderTable.tsx` |
| 6.22 | Order search and status filtering | Implemented | none — `INT-059` | `components/orders/OrdersPanel.tsx` |
| 6.23 | Order tracking timeline | Implemented | `REQ-049` | `components/orders/TrackingModal.tsx` |
| 6.24 | Orders panel reuse | panel Implemented (profile tab only); standalone `OrdersPage` **Draft** — never mounted | `INT-055` | `components/orders/OrdersPanel.tsx`, `OrdersPage.tsx` |
| 6.25 | Reviews and ratings | Implemented | `REQ-044` · `US-P1-023`; the write-a-review form → `INT-059` | `components/product/ReviewSection.tsx` |
| 6.26 | Related products | Implemented | `REQ-051` · `US-X-011` | `components/product/RelatedProducts.tsx` |
| 6.27 | Mock API service layer | Built, **orphaned** — never imported | `INT-007` | `services/eshopApi.ts` L32 |
| 6.28 | Price, date and order-id formatting | Implemented — **prices print as `$`** | `INT-057` | `lib/format.ts` |
| 6.29 | Shop route providers | Implemented | `REQ-045` | `src/app/shop/layout.tsx` |

Attached from other sections: §12.5 (an order placed at checkout never reaches the orders tab) → `INT-007`; §12.8 (no product-page quantity selector) — noted under 6.10, not a plan conflict.

*Data & content inventory.* Content: 12 products, 12 reviews (+2 replies), 7 mock orders (`eshop/data/*`). Browser state: the cart and wishlist under `ghiras_cart` and `ghiras_wishlist` (`context/EshopContext.tsx` L15–16) — by browser, never by account. In-memory state: the order list, seeded from `MOCK_ORDERS` (`hooks/useOrders.ts` L20). A cart item carries its own copy of the title and price (F-SPEC L25). Planned tables: `orders`, `order_items`.

*Content readiness* (PH1 L278–291): the 12 products ✅ real data; the 7 orders are sample records.

*Planning inputs* — PH1 L293–306.

**3. Audience & goal analysis — personas** (PH1 L329–376)

| | **Persona 1** (`US-P1-xxx`) — زائر | **Persona 2** (`US-P2-xxx`) — مسجّل الدخول |
|---|---|---|
| Primary goal here | See what the academy publishes and buy it | The same |
| Capabilities | **Everything — no account is required to order** | **Identical today**; the cart becomes account-scoped only with `REQ-081` |
| Key question | "What is for sale, and did my order go through?" | Same |

**Persona rules:** identical behaviour for both personas (PH2 L1102). Two checkout stories are tagged persona 2 but run identically for a guest, as with `US-P2-002` in `FEAT-03`. Persona 3 advances order statuses — planned (`INT-029`).

**4. Support matrix** — by reference: PH1 L380–403. Delta: none specific; the matrix itself is unapproved (`INT-018`).

**5. Constraints** — by reference: PH1 L407–429. Delta: with the uncommitted static export, every route must be static-renderable; the product route already pre-renders over the 12 products.

**6. Integration path classification** (PH1 L433–465)

| Capability | Path | Provider | Support-matrix coverage | Notes |
|---|---|---|---|---|
| Payment — **planned** | external API | undecided | — | nothing exists today → `INT-004` |
| Order notification e-mail — **planned** | external API | undecided | — | nothing exists today → `INT-005` |

**7. Scope baseline** — by reference: PH1 L469–482. Feature slice: none of the commercial constraints touches this feature beyond the global ones.

**8. Change-control note** — by reference: PH1 L486–498. Requests are in the intake table below.

*Specifications*

**9. Requirement catalogue (`REQ-xxx`)** — verbatim from PH1 L586–597 and F-REQ L25–37.

| ID | Statement | Layer | Pri | Personas | Story | PLANS status | As-built status |
|---|---|---|---|---|---|---|---|
| REQ-043 | `/shop` lists every product with category, price, rating and discount filters and a sort | FE | P0 | P1, P2 | US-P1-022 | Approved | Implemented |
| REQ-044 | A product page shows the product's images, description, features, rating and reviews | FE | P0 | P1, P2 | US-P1-023 | Approved | Implemented |
| REQ-045 | A visitor adds, removes, re-quantities and clears cart items, and the cart survives a reload | FE | P0 | P1, P2 | US-X-009 | Approved | Implemented |
| REQ-046 | A visitor adds and removes products from a wishlist that survives a reload | FE | P1 | P1, P2 | US-P1-024 | Approved | Implemented |
| REQ-047 | Checkout collects the delivery name, phone, optional Telegram handle, city, address and notes | FE | P0 | P1, P2 | US-P2-013 | Approved | Implemented |
| REQ-048 | Placing an order shows a confirmation with an order number | FE | P0 | P1, P2 | US-P2-014 | Approved | Implemented |
| REQ-049 | Order history lists orders with status, total and a tracking view | FE | P0 | P1, P2 | US-X-010 | Approved | Implemented — seeded orders only |
| REQ-050 | Shipping is free above the threshold and costs a fixed fee below it | FE | P1 | P1, P2 | US-X-010 | Approved | Implemented — fee 5, threshold 50, computed client-side |
| REQ-051 | A product page shows related products and the average rating | FE | P2 | P1, P2 | US-X-011 | Approved | Implemented |
| REQ-052 | A placed order survives a reload | **BE** | P0 | P1, P2 | US-P2-019 | Planned | **Draft** (`INT-007`) |
| REQ-075 | A placed order is persisted in the database with its items, totals, delivery details and status history | **BE** | P0 | P1, P2 | US-P2-019 | Planned | **Draft** (`INT-007`) |
| REQ-078 | The order total is captured through a payment provider, and the order is confirmed only on a verified payment — provider undecided (`INT-004`) | **BE** | P1 | P1, P2 | US-P1-032 | Planned | **Draft** (`INT-004`) |
| REQ-081 | An anonymous visitor's cart and wishlist are merged into their account on sign-in, then keyed by account, not by browser | **BE** | P1 | P1, P2 | US-X-014 | Planned | **Draft** (`INT-008`) |

*Glossary* (PH1 L679–699): **Cart** — a browser-keyed collection, not a table. **Order id** — `GH-` plus six digits (`lib/format.ts` L24–27). **Order status** — `pending | processing | shipped | delivered`. **Two wishlists** — the e-shop's product wishlist and the profile's course wishlist.

**10. Access & entitlement model** (PH1 L703–763)

| # | Capability | Persona 1 | Persona 2 | Gate |
|---|---|---|---|---|
| 1 | Browse, search, filter, read reviews | Full | Full | Public |
| 2 | Cart and wishlist | Full — per browser | Full — per browser | Public |
| 3 | Place an order | Full — **no account required** | Full | Public |
| 4 | Order history and tracking | The seven seeded orders, for everyone | The same | Public |
| 5 | Payment | Not available | Not available | planned — `REQ-078` |

**11. Non-functional requirements** — targets by reference PH1 L767–861. Feature state:
- **Accessibility:** the cart drawer has no `role="dialog"`, focus trap, `Escape` handling or scroll containment (F-DESIGN L182–184); filters are not in the URL; the result count is not announced. No scan → `INT-009`.
- **Performance:** product imagery through `next/image`; the image optimizer is switched off by the uncommitted static export.
- **Discoverability & content:** per-product title and description ✅; no canonical (`INT-038`).
- **Security & privacy:** the client computes and sends its own total (F-SPEC L101); a tampered cart could set the price.
- **Content governance:** the shop's copy is inline — no `labels.ts` (`INT-025`).

**12. Traceability rules** — PH1 L865–876. Here: 9 FE + 4 BE `REQ` → 10 `US` → `FEAT-06` → `SPEC-06` → tests (all 🔧).

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement ID'd, prioritised, planned or deferred | ✅ 13 of 13 |
| Personas and access model defined | ✅ |
| Support matrix and non-functional targets approved | ❌ Unmet — `INT-018` |
| Integration classification complete, no unresolved `none` on a business-critical integration | ❌ Unmet — payment is business-critical and undecided (`INT-004`) |
| Scope baseline signed | ❌ Unmet — `INT-016`, `INT-017`, `INT-024` |

---

### Phase 2 — User Stories & Feature Requirements (the WHAT) → `phase-2/USER-STORIES.md`

#### 2.1 Canonical story format (every story, no exceptions)
By reference: PH2 L33–78.

#### 2.2 Story catalogue (baseline — extended only through approved intake)
Ten stories, verbatim from F-US.

**Persona 1 — `US-P1-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test | As-built |
|---|---|---|---|---|---|---|
| US-P1-022 | As a visitor, I want to browse the shop, so that I can see what the academy publishes. | G: on /shop / W: the grid has rendered / T: all 12 products are listed, and the category, price, rating, discount and sort controls narrow and reorder them | P0 | REQ-043 · FEAT-06 | 🔧 useProducts | Implemented — `components/shop/ShopPage.tsx`, `FilterSidebar.tsx`, `hooks/useProducts.ts` |
| US-P1-023 | As a visitor, I want to read a product's details and other buyers' reviews, so that I can decide to buy it. | G: I open /shop/product/book-1 / W: the page has rendered / T: the description, the feature list, the rating, the reviews with their replies, the related products and the average rating are all shown | P0 | REQ-044 · FEAT-06 | 🔧 e2e product | Implemented — `components/product/ProductPage.tsx` L241–245 |
| US-P1-024 | As a visitor, I want to save a product to a wishlist, so that I can come back to it. | G: I open a product / W: I toggle the wishlist control / T: the product is added to my wishlist, the control reflects that it is saved, and the wishlist is still there after a reload | P1 | REQ-046 · FEAT-06 | 🔧 useWishlist | Implemented — `hooks/useWishlist.ts`, `context/EshopContext.tsx` |
| US-P1-032 | As a visitor, I want to pay for my order at checkout, so that the academy actually receives payment for the books I am buying. | G: I have a cart with a total / W: I complete the payment step / T: the order is confirmed only after the payment is verified, and a failed payment leaves the cart intact with a clear message | P1 | REQ-078 · FEAT-06, FEAT-11 | 🔧 e2e payment | **Draft** — no payment step exists (`INT-004`) |

**Persona 2 — `US-P2-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test | As-built |
|---|---|---|---|---|---|---|
| US-P2-013 | As a signed-in student, I want to give my delivery details at checkout, so that my order can reach me. | G: on /shop/checkout with a non-empty cart / W: the delivery form has rendered / T: the name, phone, optional Telegram handle, city, address and notes fields are present and required fields are enforced | P0 | REQ-047 · FEAT-06 | 🔧 deliveryForm | Implemented — `components/checkout/DeliveryForm.tsx`; works identically for a guest |
| US-P2-014 | As a signed-in student, I want confirmation when my order is placed, so that I know it went through. | G: I submit valid delivery details / W: the order is placed / T: the screen shows "تم استلام طلبك" together with the order number, and the cart is emptied | P0 | REQ-048 · FEAT-06 | 🔧 e2e checkout | Implemented — `CheckoutPage.tsx` L29–58, L95–103. The order lives only in this page instance's state (`INT-007`) |

**Cross-persona — `US-X-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test | As-built |
|---|---|---|---|---|---|---|
| US-X-009 | As a user, I want my cart to keep what I put in it, so that I can come back to it. | G: I have added a product to the cart / W: I reload the page / T: the product is still in the cart with its quantity; same for both personas | P0 | REQ-045 · FEAT-06 | 🔧 useCart | Implemented — `context/EshopContext.tsx` L141–164 |
| US-X-010 | As a user, I want to see what happened to my order, so that I can follow it. | G: I open the orders tab / W: it has rendered / T: each order is listed with its status, and choosing one opens a tracking view; and the delivery fee is zero above the free-shipping threshold and a fixed fee below it; same for both personas | P0 | REQ-049, REQ-050 · FEAT-06 | 🔧 orders | Implemented — the orders tab on `/profile`; fee rule at `CheckoutPage.tsx` L87–88 |
| US-X-011 | As a user, I want to see what else is available alongside a product, so that I can compare. | G: I open a product / W: the page has rendered / T: the related products and the average rating are shown; same for both personas | P2 | REQ-051 · FEAT-06 | 🔧 relatedProducts | Implemented — `ProductPage.tsx` L104, L245 |
| US-X-014 | As a user, I want my cart and wishlist to move into my account when I sign in, so that what I collected as a visitor is not lost. | G: I collected cart and wishlist items as a visitor / W: I sign in / T: they are merged into my account and are keyed by my account from then on; the merge happens once, at sign-in | P1 | REQ-081 · FEAT-06, FEAT-11 | 🔧 e2e cartMerge | **Draft** (`INT-008`) |

#### 2.3 Per-feature specification
- **Purpose.** Sell the academy's books and study kits, and let a buyer track the order (PH2 L1074).
- **Related stories.** `US-P1-022`…`024`, `US-P2-013`…`014`, `US-X-009`…`011` (and the planned `US-P1-032`, `US-X-014`).
- **Business rules and validations.** A product is `books | kits`; a cart item carries its own copy of the title and price; `SHIPPING_FEE = 5`, `FREE_SHIPPING_THRESHOLD = 50`, applied at checkout; an order id comes from `generateOrderId()` and a new order is `pending`; the order list is in-memory (PH2 L1078–1085). As built, a quantity of 0 removes the line (`EshopContext.tsx` L96–101), against the design rule (F-DESIGN L131–132) → `INT-058`.
- **Application flows.** *Main:* `/shop` → filter → product page → add to cart → drawer → checkout → delivery form → confirmation. *Alternate:* `/shop/orders` → the orders tab. *Exception:* an empty cart at checkout → the empty-cart screen `السلة فارغة` with `تصفّح المتجر` (`CheckoutPage.tsx` L60–76); an unknown product id → the branded 404 (PH2 L1087–1092).
- **Interfaces and dependencies.** Entry points #11–#14 and #20; data `eshop/data/*`; money and date formatting `eshop/lib/format.ts`. `eshopApi.submitOrderRequest()` throws and is not on the checkout path; nothing imports the service seam (PH2 L1094–1101).
- **Behaviour per persona:** identical; no account is required to order.
- **Non-functional notes.** The drawer is a fixed overlay; the floating cart button and the mobile shop nav are the small-screen affordances.
- **Open questions.** `INT-004`, `INT-007`, and `INT-055`…`INT-059` raised here.

#### 2.4 Feature index and sizing
`FEAT-06` — 4 entry points · 2 personas (0 delta) · 0 integration buckets · 9 stories · size **L** (PH2 L1323).

#### 2.5 Traceability matrix and coverage

| REQ | Story | FEAT | SPEC | Entry point | Test |
|---|---|---|---|---|---|
| REQ-043 | US-P1-022 | FEAT-06 | SPEC-06 | `/shop` | 🔧 useProducts |
| REQ-044 | US-P1-023 | FEAT-06 | SPEC-06 | `/shop/product/[id]` | 🔧 e2e product |
| REQ-045 | US-X-009 | FEAT-06 | SPEC-06 | `/shop`, `/shop/checkout` | 🔧 useCart |
| REQ-046 | US-P1-024 | FEAT-06 | SPEC-06 | `/shop/product/[id]` | 🔧 useWishlist |
| REQ-047 | US-P2-013 | FEAT-06 | SPEC-06 | `/shop/checkout` | 🔧 deliveryForm |
| REQ-048 | US-P2-014 | FEAT-06 | SPEC-06 | `/shop/checkout` | 🔧 e2e checkout |
| REQ-049, REQ-050 | US-X-010 | FEAT-06 | SPEC-06 | `/profile?tab=orders` | 🔧 orders |
| REQ-051 | US-X-011 | FEAT-06 | SPEC-06 | `/shop/product/[id]` | 🔧 relatedProducts |
| REQ-052 | US-P2-019 | FEAT-06, FEAT-11 | SPEC-06, SPEC-11 | `/profile?tab=orders` | 🔧 e2e orderPersistence |
| REQ-075 | US-P2-019 | FEAT-06, FEAT-11 | SPEC-06, SPEC-11 | `/shop/checkout` | 🔧 e2e orderPersistence |
| REQ-078 | US-P1-032 | FEAT-06, FEAT-11 | SPEC-06, SPEC-11 | `/shop/checkout` | 🔧 e2e payment |
| REQ-081 | US-X-014 | FEAT-06, FEAT-11 | SPEC-06, SPEC-11 | `/auth/login`, `/shop` | 🔧 e2e cartMerge |

Rows verbatim from PH2 L1381–1388, L1400, L1406, L1409 and L1412. Coverage (PH2 L1462–1466): every address has ≥1 story; no orphan story.

**Output rules:** IDs consistent; facts separated from assumptions; unknowns carry an `INT-xxx`.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `REQ-xxx` maps to ≥1 story | ✅ |
| Every entry point covered | ✅ |
| Every story has ≥1 acceptance criterion and ≥1 test link | ✅ on paper; **no test written** |
| Every persona's behaviour stated for every capability | ⚠️ stated; capabilities without a story → `INT-059` |
| All ambiguities listed as `INT-xxx` | ✅ |
| No orphan stories in either direction | ✅ |

---

### Phase 3 — Technical Specification (the HOW we will build) → `phase-3/TECHNICAL-SPEC.md`

#### 3.1 Stack, dependencies & licensing
By reference: PH3 L38–115. Feature delta: none beyond the mandated stack — no validation, server-state, animation or playback library is used on these routes. Selection process and fallback rule: N/A for the as-built feature. For payment — a capability outside the mandated stack — no provider is selected: `Needs confirmation` → `INT-004`.

#### 3.2 Architecture & codebase design
By reference: PH3 L188–548 and the data design PH3 L883–963. Feature delta, as built:
- **Execution model.** The product route is a true async server route over `generateStaticParams`; catalogue and checkout are client pages under a segment layout that mounts the providers.
- **Modules.** `src/features/eshop/{components/{shop,product,checkout,orders,shared},context,data,hooks,lib,services,types}` — no `pages/` folder.
- **Key abstractions.** `Product`, `CartItem`, `Order`, `Review`, `OrderStatus`; a reducer-backed context for cart and wishlist with a hydration guard (INVENTORY 6.11).
- **Deviation P8 (single source).** `SOCIAL_LINKS` is exported here a second time; the shop's copy is inline → `INT-025`.
- **Orphaned seam.** `services/eshopApi.ts` is never imported; checkout writes through `useOrders()` → `INT-007`.
- **Planned server layer** — `POST /api/orders`, `POST /api/orders/:id/pay`, `GET /api/orders`, `POST /api/cart/merge` on the Spring Boot API (F-SPEC L40–52) → **Draft**.
- **Diagrams.** By reference: F-SPEC L107–404 (UML, sequence, ERD).

#### 3.3 Per-feature technical specification (SPEC-06 — PH3 L640–652, F-SPEC)

1. **Entry points & access.** All public; no account required to order. `/shop/orders` has no screen: as built (uncommitted) it is a client component that replaces the address with `/profile?tab=orders` — F-REQ L19 and F-SPEC L18 still describe a server `redirect()`.
2. **Data & domain model.** Content and browser state as in Phase 1. Storage keys are `ghiras_cart` and `ghiras_wishlist` (`context/EshopContext.tsx` L15–16) — F-SPEC L57 and L77 name the first one `gheras_cart`.
3. **Server contracts.** None as built; four planned. **Draft.**
4. **Session & entitlement model.** None. The cart is keyed by browser. No access rule (`DEC-008`).
5. **Integration contracts.** None as built; payment and order notification planned.
6. **State model per entry point.** `/shop`: loading = `SkeletonGrid`; empty = reset panel; error ❌; offline ❌. `/shop/product/[id]`: error = `notFound()`. `/shop/checkout`: empty = `السلة فارغة`; submitting → confirmation; no failure state (PH4 §9).
7. **Content & copy sources.** `eshop/data/{products,reviews,mockOrders}.ts`; `eshop/lib/format.ts`; UI copy inline.
8. **Gaps and conflicts.** The nine rows of F-SPEC L93–105 stand. New in this pass: `INT-055` (dead `OrdersPage`), `INT-056` (key prefix and record corrections), `INT-057` (currency), `INT-058` (minus removes the line), `INT-059` (capabilities without a story).

**Output rules:** every statement traces to a story, requirement or decision; gaps routed, never filled.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `FEAT-xxx` has a `SPEC-xxx` section | ✅ SPEC-06 |
| Entity and entry-point inventories reconcile with Phase 1 | ⚠️ one storage key and one route's rendering differ (`INT-056`) |
| Every gated capability has a server-side enforcement point | ✅ N/A — nothing gated |
| Stack, licences and version pins recorded and compliance-checked | ✅ by reference; `INT-016`, `INT-019` open |
| Zero unexplained gaps | ❌ Unmet — nine existing plus five new |

---

## Decision Intake & Routing (cross-cutting, applies from Phase 2 onward) → `intake/INTAKE-LOG.md`

- **Principles.** LOG L23–31. **Intake form:** LOG L50–68.
- **Question trees by request type.** LOG L85–98, project letters (LOG L33–46); the template's trees differ — `INT-033`.
- **Routing destinations.** LOG L33–46. **Governance rules.** Freeze gates LOG L72–81 (none closed); one line per decision; the Phase 5 orphan check. **Wiring into the other phases.** LOG L208–216.
- Design-review additions (➕) in F-DESIGN are backlog candidates under `INT-012`, `INT-018` and `INT-023`, except where a row below says otherwise.

**Intake table for FEAT-06.** Existing items: IDs, types, destinations and statuses are carried from LOG L127–157; request texts are condensed — the log's wording governs. New items take the next free numbers.

| INT | Origin | Type | Request | Affects | Destination | Status |
|---|---|---|---|---|---|---|
| INT-004 | existing | A | Decide whether payment is in scope. | `REQ-078`, `US-P1-032` — the provider is part of the same decision | Phase 1 §6 + Phase 3 §3.2.6 | Open |
| INT-005 | existing | C | Choose the remaining providers: database host, e-mail provider, session lifetime | order notification | Phase 1 §6 + Phase 3 §3.1.6 | Open — approach decided (`DEC-007`) |
| INT-007 | existing | B | Make orders survive a reload | `REQ-039`, `REQ-052`, `US-P2-014`, `US-P2-019`; the orphaned service seam | Phase 1 §10 + Phase 3 §3.2.5 | Open |
| INT-008 | existing | C | Decide whether progress and collections are account-scoped | `REQ-081`, `US-X-014` | Phase 1 §10 + Phase 3 §3.2.5 | Open |
| INT-025 | existing | C | Remove the duplication and decide the copy-externalisation rule | second `SOCIAL_LINKS`; inline shop copy | Phase 3 §3.2.10 | Open |
| INT-029 | existing | A | Approve or reject the operator surface and the operator persona | nobody can advance an order status | Phase 1 §3 + Phase 2 §2.2 | Open |
| INT-055 | **new** | C | Retire or mount `components/orders/OrdersPage.tsx`. It is complete, imports the orders panel, and no route renders it; the orders live on `/profile`. INVENTORY 6.24 calls it mounted. | INVENTORY 6.24 | Phase 3 §3.3 — dead code | Open — recommended default: delete; `/shop/orders` already sends visitors to the profile |
| INT-056 | **new** | C | Correct the record and decide the storage-key prefix. The cart key is `ghiras_cart`, not `gheras_cart` (F-SPEC L57, L77; PH1 L186; INVENTORY 6.11), while the watch progress uses `gheras:`. The empty cart renders a screen, not a redirect (INVENTORY 6.20). F-US-05 L128 and F-US-06 L113 cite `INT-022` for the two-wishlist collision, which is not its subject. | SPEC-06 §4 and §6; INVENTORY 6.11, 6.20 | Phase 3 — naming and document conformance | Open — recommended default: one `gheras` prefix for every key; correct the five statements; rename one wishlist |
| INT-057 | **new** | G | Decide the shop's currency. The code prints a dollar sign through `Intl.NumberFormat('en-US')`; the design shows `ر.س`. | `REQ-050`; `eshop/lib/format.ts` L4–11; F-DESIGN L62–78, L194 | Phase 1 §2.4 — content owner | Open — recommended default: confirm the academy's currency, then make the symbol a token |
| INT-058 | **new** | D | Decide whether the drawer's minus button may remove a line. At quantity 1 it decrements to 0, and 0 removes the item with no undo. The design rule forbids this. | `REQ-045`; `CartDrawer.tsx` L147; `EshopContext.tsx` L96–101; F-DESIGN L131–132, L205 | Phase 4 §3 | Open — recommended default: stop at 1; keep removal as its own action |
| INT-059 | **new** | A | Confirm, or retire, shop capabilities that no approved requirement or story describes: store search, empty-state reset, skeleton grid, product 404, cart badge and floating button, mobile shop nav, order search and status filter, the write-a-review form. | INVENTORY 6.2, 6.5, 6.6, 6.8, 6.15, 6.16, 6.22, 6.25 | Phase 1 §9 + Phase 2 — gap-fill | Open — recommended default: keep as built; add stories at the next free IDs |

**Exit criteria:** every request has exactly one destination ✅; zero unclassified ✅; freeze respected ✅; approved scope changes reflected in Phase 1 — N/A, nothing approved.

---

### Phase 4 — UI/UX & Design System → `phase-4/DESIGN-SYSTEM.md`

Tokens, theme set and component map are product-wide (PH4). Feature delta only.

1. **Identity audit** — PH4 L55–159. Delta: product imagery and prices are the brand's commercial surface; the currency symbol is undecided (`INT-057`).
2. **Audience & goal alignment** — PH4 L161–175. Delta: one system; a guest and a signed-in student get exactly the same shop (F-DESIGN L166–167).
3. **Theming strategy** — PH4 L177–207. Delta: none specific.
4. **Design tokens** — PH4 L209–251. Delta: prices need `tabular-nums` (F-DESIGN L192).
5. **Component mapping** — PH4 L253–297. Delta (F-DESIGN L89–109): `ProductCard`, `FilterSidebar`, `CartDrawer`, `CartTrigger`, `FloatingCartButton`, `ReviewSection`, `DeliveryForm`, `OrderSummary`, `OrderTable`, `TrackingModal`, `MobileShopNav`. No payment step and no order failure state exist (`INT-004`, `INT-023`).
6. **Platform adaptation rules** — PH4 L299–315. Delta: only `MobileShopNav` has a safe-area inset; the floating cart button and the drawer do not (F-DESIGN L203) → `INT-012`.
7. **Assets & fonts** — PH4 L317–330. Delta: 12 product images through `next/image`.
8. **Accessibility & localisation** — PH4 L332–357. Delta (F-DESIGN L171–210, none verified by a scan): the cart drawer has none of the four dialog requirements; icon-only buttons lack labels; filters are not in the URL; the result count is not announced.
9. **Surface states and how errors are shown** — PH4 L359–402. The empty cart is a normal state with a next step (`CheckoutPage.tsx` L60–76). A failed cart write and a failed payment have no designed state (F-DESIGN L138–148).
10. **Design proof** — PH4 L405–424. `/shop` is a proof surface (listing). **No snapshot and no scan exist** → `INT-009`, `INT-014`.

**Exit criteria:**

| Criterion | State |
|---|---|
| Token layer implemented | ✅ (`INT-012`) |
| Proof surfaces correct in every theme and direction | ⚠️ built; unreviewed |
| Tokens and component map approved | ❌ Unmet — `INT-012`, `INT-057` |
| Every entry point has a state × error-place × persona row, every gap marked | ⚠️ rows exist; the order failure state is missing (`INT-023`) |
| The shared state components are built | ❌ Unmet — `INT-023` |

---

### Phase 5 — Verification & Acceptance → `phase-5/VERIFICATION-REPORT.md`

- **Sources of truth.** PH5 L39–52; F-REQ, F-SPEC, F-US, F-DESIGN; the implementation; the backend does not exist.
- **Conformance matrix** (PH5 §2.2 and §2.3, with this pass's corrections):

| REQ | Story | Verdict | Evidence | Gap |
|---|---|---|---|---|
| REQ-043 | US-P1-022 | 🟡 Implemented, unverified | `components/shop/ShopPage.tsx`, `hooks/useProducts.ts` | no test |
| REQ-044 | US-P1-023 | 🟡 Implemented, unverified | `components/product/ProductPage.tsx`, `ReviewSection.tsx` | no test |
| REQ-045 | US-X-009 | 🟡 Implemented, unverified | `context/EshopContext.tsx` | minus-removes-line (`INT-058`) |
| REQ-046 | US-P1-024 | 🟡 Implemented, unverified | `hooks/useWishlist.ts` | no test |
| REQ-047 | US-P2-013 | 🟡 Implemented, unverified | `components/checkout/DeliveryForm.tsx` | no test |
| REQ-048 | US-P2-014 | 🟡 Implemented, unverified | `components/checkout/CheckoutPage.tsx` | the order is lost on navigation (`INT-007`) |
| REQ-049 | US-X-010 | 🟡 Implemented, unverified | `components/orders/OrdersPanel.tsx`, `TrackingModal.tsx` | seeded orders only |
| REQ-050 | US-X-010 | 🟡 Implemented, unverified | `CheckoutPage.tsx` L87–88; `lib/format.ts` L1–2 | currency undecided (`INT-057`) |
| REQ-051 | US-X-011 | 🟡 Implemented, unverified | `components/product/RelatedProducts.tsx` | no test |
| REQ-052 | US-P2-019 | 🔧 Planned | — | `INT-007` |
| REQ-075 | US-P2-019 | 🔧 Planned | — | `INT-007` |
| REQ-078 | US-P1-032 | 🔧 Planned | — | `INT-004` |
| REQ-081 | US-X-014 | 🔧 Planned | — | `INT-008` |

- **Definition of Done for FEAT-06** (PH5 §3): lint ✅ · typecheck ✅ · unit ❌ · visual ❌ · accessibility scan ❌ · licence ✅ · migration n/a → **Not done**.
- **Machine-checked evidence.** Story-driven E2E: none. Persona matrix test: none. Contract replay: none. Analytics diff: N/A. Accessibility gate: none. Visual regression: none. Performance gate: none.
- **Dependency verification.** Mandated stack only; `INT-016`, `INT-019` open.
- **Capability verification.** Cart persistence is confirmed by reading the hydration guard only.
- **State-transition verification.** cart → checkout → confirmation → cart cleared by inspection; reload losing the order by inspection (`useOrders.ts` L20).
- **Security and privacy verification.** The client computes the total and the prices (F-SPEC L101).
- **Discoverability verification.** Per-product title and description ✅; no canonical (`INT-038`).
- **Content verification.** 12 products from one module ✅; currency symbol undecided (`INT-057`).
- **Accessibility conformance review.** Not performed.
- **Intake check.** All `INT-xxx` cited here have a destination.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement, story and specification verified with machine-checked evidence | ❌ Unmet — 0 of 13 |
| Traceability matrix has no orphans | ✅ |
| Every release blocker clear | ❌ Unverified — payment and transaction integrity (`INT-004`, `INT-007`) |
| Intake log has no unclassified request | ✅ |

---

### Roles & Risk Register (summary)

- **Roles.** All roles collapse onto the human owner (LOG L102–117; `INT-016`); the content owner owns product data and the currency (`INT-057`).
- **Top risks for FEAT-06:**
  - Transaction failure — an order is confirmed and then lost on navigation (`INT-007`).
  - A provider with no credible path found late — payment is undecided and the shop has no payment step (`INT-004`).
  - Security — the client sends its own prices and total (`REQ-078`).
  - Data loss — the minus button removes a line with no undo (`INT-058`).
  - Building on an assumption — the plan misnames the cart key and shows a currency the code does not print (`INT-056`, `INT-057`).
  - Conformance verified by humans only — a proof surface with no snapshot or scan (`INT-009`, `INT-014`).

**For FEAT-06 the shop is built and mounted, but it sells nothing: there is no payment step, a placed order is forgotten as soon as the visitor leaves the confirmation, and the client sets its own prices. Each is routed, with six existing and five new intake items; none is decided here.**
