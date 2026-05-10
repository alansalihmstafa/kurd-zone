# Kurd Zone — Roadmap

A pragmatic, phased plan from this scaffold to a production marketplace.

## ✅ Phase 0 — Foundation (this scaffold)
- Monorepo (web + api + shared)
- Prisma schema covering full domain
- Express API with JWT auth, products, categories, cart, orders (incl. COD)
- Next.js 14 App Router storefront with premium dark+green UI
- Home, listing, product detail, cart, checkout, login/register
- Seller dashboard skeleton (list/create products)
- Admin dashboard skeleton
- Driver dashboard skeleton
- i18n (en/ar/ckb/kmr) + RTL support
- Kurdistan cities data + address picker
- Seed data: categories, cities, demo users, sample products

## 🟡 Phase 1 — MVP polish (2–3 weeks)
- NextAuth integration (Google, Apple, Phone OTP via Twilio, Email)
- Image upload via Cloudinary (signed uploads from web)
- Product variants UI (color/size/storage)
- Reviews & ratings (write, list, helpful votes, photos)
- Wishlist + recently viewed (persisted)
- Search (Postgres `pg_trgm` + filters: price, brand, rating, city, category)
- Order tracking timeline UI
- Email notifications (Resend) + in-app notifications

## 🟢 Phase 2 — Marketplace ops (3–4 weeks)
- Seller verification workflow + admin approvals
- Commission system + payouts ledger
- Coupons & discounts engine
- Returns & refunds workflow
- Real-time chat (Socket.IO): buyer ↔ seller, buyer ↔ support
  - text, images, voice notes, seen status
- Push notifications (web push + FCM)
- Driver app routes: accept order, status updates, cash-collected confirmation
- Live order GPS tracking (driver pings → customer map)

## 🔵 Phase 3 — Payments & growth (3–4 weeks)
- Stripe Checkout + saved cards + Apple/Google Pay
- Local gateways: FastPay, FIB, Zain Cash, Asia Hawala (adapter pattern in `payments/providers/*`)
- PayPal
- Promotions: flash sales, deals of the day, sponsored listings
- Ads system (banner inventory, seller-paid promotions)
- Analytics dashboards (sales, conversion, traffic) — Recharts

## 🟣 Phase 4 — Scale & quality
- 2FA (TOTP + SMS)
- Anti-fraud rules engine + device fingerprinting
- Full Arabic/Kurdish translations review with native speakers
- SEO: sitemap, structured data (Product, Offer, Review), OG images
- Performance: ISR, image CDN, edge caching
- Observability: Sentry, OpenTelemetry, Prometheus
- E2E tests: Playwright for buyer & seller flows
- Mobile apps: React Native / Expo sharing the same API

## 🔴 Phase 5 — Beyond
- AI recommendations & semantic search (pgvector)
- Voice search in Kurdish/Arabic
- Multi-currency (IQD, USD, EUR) with live FX
- B2B portal & bulk orders
- Service categories (booking/scheduling)
- Auctions & used-items haggling
