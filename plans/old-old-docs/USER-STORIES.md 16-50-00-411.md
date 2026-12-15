# FEAT-06 — E-shop — user stories

**10 stories.** 4 for persona 1, 2 for persona 2, 4 cross-persona.
7 `Implemented` (frontend as built) · 3 `Planned` (need the backend).
**Derived from:** `plans/phase-2/USER-STORIES.md` §2.2 · `plans/phase-1/REQUIREMENTS.md` §9

```
US-P1-022
Story:      As a visitor, I want to browse the shop, so that I can see what the academy publishes.
Rules:      1 capability per story
Acceptance: Given I am on /shop, When the grid has rendered, Then all 12 products are listed, and the category, price, rating, discount and sort controls narrow and reorder them.
Links:      REQ-043 · FEAT-06 · 🔧 tests/unit/features/eshop/useProducts.test.tsx › filters and sorts the product list
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-023
Story:      As a visitor, I want to read a product's details and other buyers' reviews, so that I can decide to buy it.
Rules:      1 capability per story
Acceptance: Given I open /shop/product/book-1, When the page has rendered, Then the description, the feature list, the rating, the reviews with their replies, the related products and the average rating are all shown.
Links:      REQ-044 · FEAT-06 · 🔧 tests/e2e/eshop/product.spec.ts › renders the product detail with reviews and related products
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-024
Story:      As a visitor, I want to save a product to a wishlist, so that I can come back to it.
Rules:      1 capability per story
Acceptance: Given I open a product, When I toggle the wishlist control, Then the product is added to my wishlist, the control reflects that it is saved, and the wishlist is still there after a reload.
Links:      REQ-046 · FEAT-06 · 🔧 tests/unit/features/eshop/useWishlist.test.tsx › toggles and persists a wishlist item
Priority:   P1 should-ship
Status:     Implemented
```

```
US-P1-032
Story:      As a visitor, I want to pay for my order at checkout, so that the academy actually receives payment for the books I am buying.
Rules:      1 capability per story
Acceptance: Given I have a cart with a total, When I complete the payment step, Then the order is confirmed only after the payment is verified, and a failed payment leaves the cart intact with a clear message. (Needs FEAT-11 and a provider decision — INT-004.)
Links:      REQ-078 · FEAT-06, FEAT-11 · 🔧 tests/e2e/eshop/payment.spec.ts › confirms only a paid order
Priority:   P1 should-ship
Status:     Planned
```

```
US-P2-013
Story:      As a signed-in student, I want to give my delivery details at checkout, so that my order can reach me.
Rules:      1 capability per story
Acceptance: Given I am on /shop/checkout with a non-empty cart, When the delivery form has rendered, Then the name, phone, optional Telegram handle, city, address and notes fields are present and required fields are enforced.
Links:      REQ-047 · FEAT-06 · 🔧 tests/unit/features/eshop/deliveryForm.test.tsx › enforces the required delivery fields
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P2-014
Story:      As a signed-in student, I want confirmation when my order is placed, so that I know it went through.
Rules:      1 capability per story
Acceptance: Given I submit valid delivery details, When the order is placed, Then the screen shows "تم استلام طلبك" together with the order number, and the cart is emptied.
Links:      REQ-048 · FEAT-06 · 🔧 tests/e2e/eshop/checkout.spec.ts › confirms the order and empties the cart
Priority:   P0 must-ship
Status:     Implemented
```

```
US-X-009
Story:      As a user, I want my cart to keep what I put in it, so that I can come back to it.
Rules:      1 capability per story
Acceptance: Given I have added a product to the cart, When I reload the page, Then the product is still in the cart with its quantity; and for a visitor and for a signed-in student the outcome is the same.
Links:      REQ-045 · FEAT-06 · 🔧 tests/unit/features/eshop/useCart.test.tsx › restores the cart after a reload
Priority:   P0 must-ship
Status:     Implemented
```

```
US-X-010
Story:      As a user, I want to see what happened to my order, so that I can follow it.
Rules:      1 capability per story
Acceptance: Given I open the orders tab, When it has rendered, Then each order is listed with its status, and choosing one opens a tracking view; and the delivery fee is zero above the free-shipping threshold and a fixed fee below it. For a visitor and for a signed-in student the outcome is the same.
Links:      REQ-049, REQ-050 · FEAT-06 · 🔧 tests/unit/features/eshop/orders.test.tsx › lists the orders and applies the shipping rule
Priority:   P0 must-ship
Status:     Implemented
```

```
US-X-011
Story:      As a user, I want to see what else is available alongside a product, so that I can compare.
Rules:      1 capability per story
Acceptance: Given I open a product, When the page has rendered, Then the related products and the average rating are shown. For a visitor and for a signed-in student the outcome is the same.
Links:      REQ-051 · FEAT-06 · 🔧 tests/unit/features/eshop/relatedProducts.test.tsx › renders the related products and the average rating
Priority:   P2 nice-to-have
Status:     Implemented
```

```
US-X-014
Story:      As a user, I want my cart and wishlist to move into my account when I sign in, so that what I collected as a visitor is not lost.
Rules:      1 capability per story
Acceptance: Given I collected cart and wishlist items as a visitor, When I sign in, Then they are merged into my account and are keyed by my account from then on — no longer by the browser. For a visitor and for a signed-in student the merge happens once, at sign-in. (Needs FEAT-11.)
Links:      REQ-081 · FEAT-06, FEAT-11 · 🔧 tests/e2e/eshop/cartMerge.spec.ts › merges the anonymous cart on sign-in
Priority:   P1 should-ship
Status:     Planned
```

## Cross-feature awareness

| This unit's story | Touches | The sibling story it must stay consistent with |
|---|---|---|
| `US-P1-022` (the catalogue) | **FEAT-10 Content pipeline** | `US-X-012` — the product data has one source |
| `US-P1-023` (product detail) | **FEAT-09**, **FEAT-11** | `US-X-013`, `US-X-019` — the product page is a public, shareable surface |
| `US-P1-024` (wishlist) | **FEAT-05 Profile** | `US-P2-010` — the profile has a *course* wishlist; this is the *product* one. Same word, two stores — `INT-022` |
| `US-X-009` (the cart) | **FEAT-04 Authentication** | `US-X-014` — the reload behaviour changes when the cart becomes account-scoped |
| `US-P2-013` (delivery form) | **FEAT-11 Platform** | `US-P1-032` — the payment step sits after the form and shares its state |
| `US-P2-014` (confirmation) | **FEAT-05 Profile**, **FEAT-11** | `US-P2-019` (the order must survive a reload), `US-O-001` (the operator who advances the status) |
| `US-X-010` (order history + shipping) | **FEAT-05 Profile** | `US-P2-011` — the history is rendered on the profile page, not here |
| `US-X-011` (related products) | — | — |
| `US-X-014` (cart merge) | **FEAT-04 Authentication** | `US-P2-003` — the merge happens at the moment the session is written |
| `US-P1-032` (payment) | **FEAT-11 Platform** | `US-O-004` — a failed payment must be caught and reported, not swallowed |

**Inbound:** FEAT-01 links to the shop; FEAT-04 triggers the cart merge; FEAT-05
renders this unit's orders.

## Coverage

| REQ | Story | Test | Table |
|---|---|---|---|
| REQ-043 | US-P1-022 | 🔧 useProducts | — |
| REQ-044 | US-P1-023 | 🔧 e2e product | — |
| REQ-045 | US-X-009 | 🔧 useCart | `order_items` (on order) |
| REQ-046 | US-P1-024 | 🔧 useWishlist | — |
| REQ-047 | US-P2-013 | 🔧 deliveryForm | `orders` |
| REQ-048 | US-P2-014 | 🔧 e2e checkout | `orders` |
| REQ-049, REQ-050 | US-X-010 | 🔧 orders | `orders` |
| REQ-051 | US-X-011 | 🔧 relatedProducts | — |
| REQ-052, REQ-075 | US-P2-019 (owned by FEAT-05) | 🔧 e2e orderPersistence | `orders`, `order_items` |
| REQ-078 | US-P1-032 | 🔧 e2e payment | `orders.payment_ref` |
| REQ-081 | US-X-014 | 🔧 e2e cartMerge | `orders`, `order_items` (on order) |

**Database tables touched:** `orders`, `order_items` — defined in
`plans/phase-3/DATABASE-DESIGN.md` §3.5–§3.6.

## Open questions

`INT-004` — is payment in scope, and with which provider · `INT-007` — an order must
survive a reload, and the service seam must stop being orphaned · `INT-008` —
account-scoped cart and wishlist · `INT-029` — the operator surface that advances order
statuses · `INT-022` — the two different "wishlist" concepts · `INT-025` — the
duplicated `SOCIAL_LINKS` export and the inline shop copy.
