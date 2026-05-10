# Kurd Zone — Architecture

## High-level

```
┌──────────────┐     HTTPS      ┌──────────────────┐     SQL     ┌──────────────┐
│  Next.js 14  │ ◄────────────► │  Express API     │ ◄─────────► │ PostgreSQL   │
│  (Vercel)    │   REST + WS    │  (Railway/Render)│   Prisma    │ (Neon/Supa)  │
└──────┬───────┘                └────────┬─────────┘             └──────────────┘
       │                                  │
       │ NextAuth (Google/Apple/Phone)     │ Socket.IO (chat, tracking)
       │ Cloudinary (images, videos)       │ Stripe + local gateways
       │ next-intl (en/ar/ckb/kmr)         │ Resend (email), Twilio (SMS/OTP)
       │                                   │ Cloudinary signed uploads
```

## Domain model (Prisma)

Core entities:
- **User** — base account; `role: CUSTOMER | SELLER | DRIVER | ADMIN`
- **SellerProfile** — store name, verification status, bank info, ratings
- **DriverProfile** — vehicle, license, current city, online status
- **Address** — province / city / area / street / landmark, geo
- **Category** — hierarchical (parent → children)
- **Product** — title, slug, description, brand, condition, images, videos, base price, stock, sellerId, categoryId
- **ProductVariant** — color/size/storage with own SKU/price/stock
- **Cart / CartItem**
- **Order / OrderItem** — status timeline, payment method (COD or ONLINE)
- **Payment** — provider, status, amount, refunds
- **Shipment** — assigned driver, status, GPS pings, cashCollected
- **Review** — rating, text, photos, verifiedPurchase, helpful votes
- **Wishlist / RecentlyViewed**
- **Coupon**
- **Conversation / Message** — buyer↔seller, buyer↔support
- **Notification**
- **City / Province** — Kurdistan regions

## API surface (REST under `/api`)

```
/auth        register, login, me, refresh, logout, forgot, reset
/users       me, update, addresses CRUD
/sellers     apply, me, products CRUD, analytics
/categories  list, tree
/products    list (filters, search, sort), get, byId, related
/cart        get, add, update, remove, clear
/orders      create (COD or ONLINE), list (mine), get, cancel, track
/payments    create-intent, webhook (stripe)
/shipments   driver: list-available, accept, update-status, confirm-cash
/reviews     list (by product), create, helpful
/wishlist    list, add, remove
/chat        conversations, messages, send (also via Socket.IO)
/notifications  list, mark-read
/admin       users, sellers, products, orders, payouts, disputes, ads
/cities      list (Kurdistan)
```

## Auth & security
- JWT (HS256) access tokens, 7d expiry; refresh in httpOnly cookie (planned).
- bcrypt password hashing (12 rounds).
- Helmet, CORS allowlist, express-rate-limit on `/auth` and `/orders`.
- Zod validation on every endpoint.
- Role middleware: `requireRole('ADMIN' | 'SELLER' | ...)`.
- Per-resource ownership checks (a seller can only edit their own products).

## Realtime
- Socket.IO namespace `/chat` for messaging; `/tracking` for driver GPS pings.
- Rooms per `conversationId` and `orderId`.

## Payments
- **Online:** Stripe (cards, Apple Pay, Google Pay) via PaymentIntents; webhook `/payments/webhook`.
- **Local:** adapter interface `PaymentProvider` — implementations for FastPay, FIB, Zain Cash plug into the same flow.
- **COD:** order created with `paymentMethod=COD`, `payment.status=PENDING_ON_DELIVERY`. Driver app marks `cashCollected=true` → triggers payout.

## Frontend structure (`apps/web/src/app`)

```
(storefront)/
  page.tsx              → Home (hero, categories, deals, trending, flash sale)
  products/page.tsx     → listing with filters
  products/[slug]/page.tsx → product detail
  cart/page.tsx
  checkout/page.tsx     → address + payment (COD/online)
  account/...           → orders, addresses, wishlist, reviews
(auth)/
  login/, register/
seller/                 → seller dashboard (overview, products, orders, analytics)
admin/                  → admin dashboard (users, sellers, products, orders, ads)
driver/                 → driver dashboard (available, my orders, earnings)
```

## Deployment

| Service        | Provider              |
|----------------|-----------------------|
| Web            | Vercel                |
| API            | Railway / Render / Fly|
| Database       | Neon / Supabase / RDS |
| Object storage | Cloudinary / S3       |
| Email          | Resend / SES          |
| SMS / OTP      | Twilio                |
| Monitoring     | Sentry + Logtail      |
