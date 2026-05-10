# Kurd Zone — Kurdistan's Premium Marketplace

> Amazon-inspired multi-vendor marketplace, customized for Kurdistan. Buyers, sellers, drivers, and admins on one premium platform with multi-city shipping, COD, online payments, real-time chat, and 4-language support (Kurdish Sorani, Kurmanji, Arabic, English).

![Stack](https://img.shields.io/badge/stack-Next.js%2014%20%7C%20Express%20%7C%20Prisma%20%7C%20PostgreSQL-1f7a3d)

---

## ✨ Highlights

- **Premium UI** — dark + green theme, gradients, Framer Motion, Tailwind, fully responsive (desktop / tablet / mobile).
- **4 user roles** — Customer, Seller, Driver, Admin (each with its own dashboard).
- **Multi-vendor** — anyone can register as a seller and list products.
- **Multi-city Kurdistan** — Erbil, Sulaymaniyah, Duhok, Halabja, Zakho, Akre, Koya, Ranya, Chamchamal, Soran, Shaqlawa, Kalar, Penjwen, Kirkuk + more, with per-city shipping.
- **Payments** — Stripe scaffolding for cards / Apple Pay / Google Pay, plus **Cash on Delivery** flow with driver collection tracking.
- **i18n** — English, Arabic, Kurdish (Sorani ckb), Kurdish (Kurmanji kmr) with RTL.
- **Real-time** — Socket.IO scaffolding for chat and live order tracking.
- **Security** — JWT auth, bcrypt, Helmet, rate limiting, role-based middleware, validation.

---

## 🗂 Monorepo

```
kurdzone/
├─ apps/
│  ├─ web/     → Next.js 14 (App Router, TS, Tailwind) — storefront + all dashboards
│  └─ api/     → Express + TypeScript + Prisma — REST API & realtime
├─ packages/
│  └─ shared/  → shared types, constants (Kurdistan cities, currencies, roles)
├─ ROADMAP.md
├─ ARCHITECTURE.md
└─ README.md
```

---

## 🚀 Quick start

### Prerequisites
- Node.js ≥ 20
- PostgreSQL ≥ 14 (locally or any cloud provider — Railway / Neon / Supabase)
- npm ≥ 10

### 1. Install
```bash
npm install
```

### 2. Configure env

Create `apps/api/.env`:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/kurdzone?schema=public"
JWT_SECRET="change-me-to-a-long-random-string"
JWT_EXPIRES_IN="7d"
PORT=4000
CORS_ORIGIN="http://localhost:3000"
STRIPE_SECRET_KEY=""
CLOUDINARY_URL=""
```

Create `apps/web/.env.local`:
```env
NEXT_PUBLIC_API_URL="http://localhost:4000/api"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
NEXTAUTH_SECRET="change-me"
```

### 3. Database
```bash
npm run db:migrate     # creates schema
npm run db:seed        # seeds categories, cities, demo users & products
```

### 4. Run
```bash
npm run dev            # starts api (4000) + web (3000) in parallel
```

Open <http://localhost:3000>.

### Demo accounts (after seed)
| Role     | Email                    | Password    |
|----------|--------------------------|-------------|
| Admin    | admin@kurdzone.com       | Admin@123   |
| Seller   | seller@kurdzone.com      | Seller@123  |
| Driver   | driver@kurdzone.com      | Driver@123  |
| Customer | customer@kurdzone.com    | Customer@123|

---

## 📚 Docs

- **[ROADMAP.md](./ROADMAP.md)** — phased build plan from MVP to scale.
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** — system design, data model, API surface.

---

## 🛠 Tech stack

**Frontend** — Next.js 14, TypeScript, Tailwind CSS, Framer Motion, Zustand, Lucide icons, NextAuth-ready, next-intl.
**Backend** — Node.js, Express, TypeScript, Prisma ORM, Zod, Socket.IO, JWT, bcrypt, Helmet, express-rate-limit, Multer.
**Database** — PostgreSQL.
**Storage** — Cloudinary (configurable to S3).
**Payments** — Stripe + Cash-on-Delivery flow (extensible to FastPay/FIB/Zain Cash).
**Deployment** — Vercel (web) + Railway/Render (api) + Neon/Supabase (db).

---

## 📜 License

Proprietary © Kurd Zone. All rights reserved.
