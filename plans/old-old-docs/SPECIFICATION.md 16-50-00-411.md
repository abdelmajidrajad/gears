# SPEC-06 — FEAT-06 E-shop

**Purpose.** Sell the academy's books and study kits, take payment, and let a buyer
follow the order — and, once the backend lands, keep the order and the cart on the
server rather than in the browser.
**Layer:** `FE` (frontend, as built) + `BE` (order store, payment, cart merge) · **Requirements:** `REQ-043`…`052`, `REQ-075`, `REQ-078`, `REQ-081` · **Stories:** `US-P1-022`…`024`, `032`, `US-P2-013`, `014`, `US-X-009`…`011`, `014`
**Derived from:** `plans/phase-3/TECHNICAL-SPEC.md` §3.3–§3.5 · `plans/phase-3/DATABASE-DESIGN.md` §3.5–§3.6 · `plans/phase-1/REQUIREMENTS.md` §9
**No implemented code changes.**

## 1. Entry points & access

| Address | Persona access | Rendering | Notes |
|---|---|---|---|
| `/shop` | Public | server shell → client | the layout mounts `EshopProvider` → `CartDrawerProvider` for the whole segment |
| `/shop/product/[id]` | Public | **async server**, `generateStaticParams`, `generateMetadata` | `notFound()` on an unknown id |
| `/shop/product/[id]` (404) | Public | `not-found.tsx` | the branded product 404 |
| `/shop/checkout` | Public — **no account required** | server shell → client | the empty-cart screen is the guard |
| `/shop/orders` | Public | server | `redirect('/profile?tab=orders')` |

## 2. Data & domain model

| Type | Source | Notes |
|---|---|---|
| `Product` | `src/features/eshop/types/index.ts` | `id, titleAr, titleEn, category ('books'\|'kits'), price, oldPrice, discountPercent, discountBadge, rating, views, date, isFree, keywords, image, descAr, descEn, featuresAr?, featuresEn?` |
| `CartItem` | same | `id, titleAr, titleEn, price, qty, image` — carries **its own copy** of the title and price, so the cart does not re-read the catalogue |
| `Order` | same | `id, clientName, phone, telegramUsername?, city, date, total, status ('pending'\|'processing'\|'shipped'\|'delivered'), items[]` |
| `Review` | `eshop/data/reviews.ts` | `id, productId, author, date, rating, text, votes, replies[]` — 12 reviews + 2 replies |
| `OrderStatus` | `eshop/types/index.ts` | the four statuses an operator advances |

Records: **12 products**, **7 mock orders**, **12 reviews**.

**Domain functions** (`eshop/data/lookup.ts`, `eshop/lib/format.ts`):
`getProductById`, `getRelatedProducts`, `getReviewsByProduct`, `getAverageRating`,
`SHIPPING_FEE = 5`, `FREE_SHIPPING_THRESHOLD = 50`, `generateOrderId`, `formatPrice`.

**Service seam** (`eshop/services/eshopApi.ts`): `fetchProducts`, `fetchProductById`,
`fetchReviewsByProduct`, `fetchOrders` resolve mocks; **`submitOrderRequest()` throws
`'Order submission API not implemented'` — and is not on the checkout path** → `INT-007`.

## 3. Server contracts

**None as built.** Planned — **on the Spring Boot API** (`gears-academy-api`, `DEC-007`):

| Contract | Purpose | Requirement |
|---|---|---|
| `POST /api/orders` | create the order from the cart; apply the shipping rule; compute the total **server-side** | `REQ-047`, `REQ-075` |
| `POST /api/orders/:id/pay` | hand the total to the payment provider and confirm only on a verified payment | `REQ-078` |
| `GET /api/orders` | the buyer's orders, account-scoped | `REQ-049` |
| `POST /api/cart/merge` | merge the anonymous cart and wishlist into the account at sign-in | `REQ-081` |

**The total must never be trusted from the client.** The cart carries its own prices
today; server-side, the total is recomputed from the catalogue.

## 4. Session & access

**As built:** none — the shop is entirely public. The cart is keyed by
`localStorage['gheras_cart']` — **by browser, not by account**. A guest may order with
no account, and the order is identified only by its number.

**Planned** (`REQ-081`): the cart and wishlist merge into the account at sign-in and are
keyed by the account thereafter. An order placed as a guest is claimed by the account
when one is created (`orders.user_id` is nullable).

## 5. Integration contracts

**None as built.** Planned:

| Contract | Mechanism | Notes |
|---|---|---|
| Payment | A provider (Stripe / Tap / others) | The order is confirmed **only** on a verified payment; a failed payment leaves the cart intact. `INT-004` decides whether this exists at all |
| Order notification | E-mail — the platform's provider | The buyer gets a confirmation; the operator is alerted to a new order |

## 6. State model

| State | Where | Shape |
|---|---|---|
| Cart + wishlist | `EshopContext` | `cart`, `wishlist`, `cartTotal`, `add/remove/update/clear` — persisted to `gheras_cart` / `gheras_wishlist` |
| Drawer | `CartDrawerContext` | `open` / `close` |
| Orders | `useOrders` | `orders` in component `useState` seeded from `MOCK_ORDERS`; `submitOrder` prepends a `pending` order — **lost on reload** |
| Filters, sort | `useProducts` | an in-memory filter over the loaded array |
| Checkout | `CheckoutPage` | `submitting`, `orderId` — the confirmation replaces the form |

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
| **Orders do not survive a reload** | Orders live in component `useState`; the buyer loses the order history on refresh | `INT-007` / `REQ-052`, `REQ-075` |
| The service seam is bypassed on the only write path | `submitOrderRequest()` throws; checkout calls `useOrders()` instead — the seam is orphaned | `INT-007` |
| **No payment step** | The shop "sells" with no money changing hands | `INT-004` / `REQ-078` |
| The cart is keyed by browser | A signed-in student's cart is not theirs | `INT-008` / `REQ-081` |
| The client sends its own prices | A tampered cart could set the total | `REQ-078` — recompute server-side |
| Nobody can advance an order status | A real order would sit at `pending` forever | `INT-029` / `REQ-087` (FEAT-11) |
| `SOCIAL_LINKS` is exported a second time here | Same name, different shape, 4 channels instead of 5 | `INT-025` |
| The checkout has no failure state | The only failure mode is field validation | `INT-023` |
| The shop's copy is inline | Inconsistent with `profile/labels.ts` | `INT-025` |

## 9. Diagrams — UML class diagram

The cart is a **client-side collection**; the order is a **server-side record**. The
boundary between them is the checkout.

```mermaid
classDiagram
    class ShopPage {
        +Product[] products
        +string category
        +number priceMax
        +number ratingMin
        +ProductSort sort
        +render() JSX
    }

    class FilterSidebar {
        +string category
        +number priceMax
        +number ratingMin
        +boolean onDiscount
        +onChange(patch) void
    }

    class ProductCard {
        +Product product
        +boolean inWishlist
        +onToggleWishlist() void
    }

    class ProductPage {
        +Product product
        +Review[] reviews
        +Product[] related
        +render() JSX
    }

    class CartDrawer {
        +CartItem[] items
        +number subtotal
        +onCheckout() void
    }

    class CheckoutPage {
        +DeliveryForm form
        +OrderSummary summary
        +string orderId
        +onSubmit(form) void
    }

    class DeliveryForm {
        +string clientName
        +string phone
        +string telegramUsername
        +string city
        +string address
        +string notes
    }

    class OrderSummary {
        +CartItem[] items
        +number subtotal
        +number shippingFee
        +number total
    }

    class EshopContext {
        +CartItem[] cart
        +string[] wishlist
        +number cartTotal
        +add(product) void
        +remove(id) void
        +update(id, qty) void
        +clear() void
    }

    class UseOrders {
        +Order[] orders
        +submitOrder(form) Order
    }

    class Product {
        +string id
        +string titleAr
        +string titleEn
        +ProductCategory category
        +number price
        +number oldPrice
        +number discountPercent
        +number rating
        +string image
        +string descAr
    }

    class CartItem {
        +string id
        +string titleAr
        +number price
        +number qty
        +string image
    }

    class Order {
        +string id "GH-xxxxxx"
        +string clientName
        +string phone
        +string city
        +number total
        +OrderStatus status
        +OrderItem[] items
    }

    class OrderItem {
        +string productId
        +string title
        +number price
        +number qty
    }

    class Review {
        +number id
        +string author
        +number rating
        +string text
        +Reply[] replies
    }

    class OrderStatus {
        <<enumeration>>
        pending
        processing
        shipped
        delivered
    }

    class ShippingRule {
        <<static>>
        +number FEE "5"
        +number FREE_THRESHOLD "50"
        +feeFor(subtotal) number
    }

    class OrderApi {
        +create(form, cart) Order
        +pay(orderId) PaymentResult
        +list() Order[]
    }

    ShopPage --> FilterSidebar
    ShopPage --> ProductCard
    ProductCard --> Product
    ProductPage --> Product
    ProductPage --> Review
    ShopPage --> EshopContext
    ProductPage --> EshopContext
    CartDrawer --> EshopContext
    CartDrawer --> OrderSummary
    CheckoutPage --> DeliveryForm
    CheckoutPage --> OrderSummary
    CheckoutPage --> UseOrders
    OrderSummary --> CartItem
    UseOrders --> Order
    Order --> OrderItem
    Order --> OrderStatus
    OrderSummary ..> ShippingRule : applies
    UseOrders ..> OrderApi : calls
```

## 10. Diagrams — sequence diagram

The checkout, with the **server-computed total** and the optional payment step.

```mermaid
sequenceDiagram
    actor Buyer
    participant Shop as ShopPage
    participant Ctx as EshopContext
    participant Cart as CartDrawer
    participant Checkout as CheckoutPage
    participant Api as gears-academy-api
    participant Db as PostgreSQL
    participant Pay as Payment provider

    Buyer->>Shop: browse and filter
    Shop->>Ctx: cart is in localStorage
    Buyer->>Cart: open the cart
    Buyer->>Cart: proceed to checkout
    Cart->>Checkout: render the delivery form + summary
    Buyer->>Checkout: fill the form and submit
    Checkout->>Checkout: zod validation (client convenience)
    Checkout->>Api: POST /api/orders { items, customer }
    Api->>Db: read the catalogue (read-only copy)
    Api->>Api: RECOMPUTE subtotal, shipping fee and total
    Api->>Db: INSERT orders + order_items
    Api-->>Checkout: 201 { id: GH-xxxxxx, total }
    Note over Checkout,Api: the client total is never trusted

    opt payment is in scope (INT-004)
        Checkout->>Api: POST /api/orders/{id}/pay
        Api->>Pay: capture the amount
        alt paid
            Pay-->>Api: verified
            Api->>Db: UPDATE orders SET payment_ref, status='pending'
            Api-->>Checkout: 200 paid
        else failed
            Pay-->>Api: declined
            Api-->>Checkout: 502 provider
            Checkout-->>Buyer: "فشل الدفع. لم يتم خصم أي مبلغ." — the cart is intact
        end
    end

    Checkout-->>Buyer: "تم استلام طلبك" + the order number
    Checkout->>Ctx: clear the cart
```

```mermaid
sequenceDiagram
    actor Operator
    participant Admin as /admin/orders
    participant Api as gears-academy-api
    participant Db as PostgreSQL
    actor Buyer

    Operator->>Admin: open the orders list
    Admin->>Api: GET /api/admin/orders?status=
    Api->>Db: SELECT orders (staff only)
    Db-->>Api: orders
    Api-->>Admin: the list
    Operator->>Admin: set GH-103128 → "تم الشحن"
    Admin->>Api: POST /api/admin/orders/{id}/status
    Api->>Api: authorise (role = staff)
    Api->>Db: UPDATE orders SET status, status_at
    Api-->>Admin: 200
    Admin-->>Operator: the row shows the new status

    Buyer->>Admin: open the tracking view
    Admin->>Api: GET /api/orders/{id}
    Api->>Db: SELECT orders
    Api-->>Admin: status = "تم الشحن"
    Admin-->>Buyer: the new status
```

## 11. Diagrams — Postgres ERD

This feature **owns** `orders` and `order_items`. `orders.user_id` is **nullable** — a
guest may order without an account — and `order_items` carries **copies** of the title
and price so a historical order still reads correctly.

```mermaid
erDiagram
    orders {
        text id PK "GH-xxxxxx"
        uuid user_id FK "nullable — a guest may order"
        text client_name
        text phone
        text telegram_username
        text city
        text address
        text notes
        numeric subtotal
        numeric shipping_fee
        numeric total "generated"
        char currency "SAR"
        order_status status
        timestamptz status_at
        text payment_ref "null while payment is out of scope"
        timestamptz placed_at
    }
    order_items {
        text order_id PK,FK
        text product_id PK "soft reference"
        text title "copy"
        text title_en "copy"
        numeric price "copy"
        int qty
    }
    users {
        uuid id PK
        citext email UK
    }
    users ||--o{ orders : "placed by"

    FEAT_06_VIEW {
        text product_id "read-only, from the catalogue"
        numeric price "read-only, from the catalogue"
    }
    FEAT_06_VIEW }o..|| order_items : "referenced by (no FK)"
```

**JPA notes.** `Order` is a `@Entity` keyed by a **String** `id` (the academy's own
`GH-xxxxxx` format — the buyer quotes it, so it is not a uuid); `total` is a
**generated** column so it can never disagree with `subtotal + shipping_fee`; `user_id`
is a nullable `@ManyToOne` to `User`; `OrderItem` uses a composite `@EmbeddedId`
(`orderId` + `productId`) with `@ManyToOne Order`, `cascade = ALL,
orphanRemoval = true`. The **cart is not a table** — it merges into the account at
sign-in (`REQ-081`) and becomes `order_items` only when an order is placed.
Full schema: `../../phase-3/DATABASE-DESIGN.md` §2, §9.

## Cross-feature links

| Direction | What |
|---|---|
| Reads from `FEAT-04` | The sign-in that triggers the cart merge (`REQ-081`) |
| Feeds `FEAT-05` | The orders the profile's orders tab lists (`REQ-039`) |
| Reached from `FEAT-01` | The header's "المتجر" link |
| Will consume `FEAT-11` | The order store, the payment capture, the operator status endpoint |
| Consumes `FEAT-09` | Tokens and both theme axes; the safe-area inset on the mobile shop nav |
| Owns 2 tables | `orders`, `order_items` — `plans/phase-3/DATABASE-DESIGN.md` §3.5–§3.6 |
