# Kurd Zone — Setup walkthrough

A copy-paste guide to get everything running locally.

## 1. Install

```powershell
# at the project root
npm install
```

This will install all monorepo workspaces (`apps/web`, `apps/api`, `packages/shared`).

## 2. Start a Postgres database

Pick one:

**Option A — Docker (easiest)**
```powershell
docker run --name kurdzone-pg -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres:16
```

**Option B — Cloud** — Create a free database on [Neon](https://neon.tech) or [Supabase](https://supabase.com) and copy the connection string.

## 3. Configure env

Create `apps/api/.env` (copy from `.env.example`):
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/kurdzone?schema=public"
JWT_SECRET="replace-me-with-a-32+-char-random-string"
JWT_EXPIRES_IN="7d"
PORT=4000
CORS_ORIGIN="http://localhost:3000"
```

Create `apps/web/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 4. Migrate & seed

```powershell
npm run db:migrate     # creates tables
npm run db:seed        # seeds cities, categories, demo users + products
```

Demo accounts after seed:

| Role     | Email                    | Password    |
|----------|--------------------------|-------------|
| Admin    | admin@kurdzone.com       | Admin@123   |
| Seller   | seller@kurdzone.com      | Seller@123  |
| Driver   | driver@kurdzone.com      | Driver@123  |
| Customer | customer@kurdzone.com    | Customer@123|

## 5. Run

```powershell
npm run dev
```

- Web: http://localhost:3000
- API: http://localhost:4000/health

## 6. Try the flows

1. Open http://localhost:3000 — premium dark+green homepage with hero, categories, deals.
2. Click any product → product detail page → **Add to cart** (you'll be redirected to login if not signed in).
3. Sign in as `customer@kurdzone.com / Customer@123`.
4. Go to **Cart** → **Checkout** → fill address → choose **Cash on Delivery** → **Place order** ✅
5. Switch language from the globe icon in the header (en / ar / ckb / kmr) — RTL applied for ar/ckb.
6. Sign in as **seller** → go to `/seller` → **New product** → publish.
7. Sign in as **driver** → go to `/driver` → accept a shipment → mark as delivered (with cash collected for COD).
8. Sign in as **admin** → go to `/admin` → see marketplace stats and approve sellers.

## Troubleshooting

- **Prisma client errors** — run `npm run db:generate` inside `apps/api`.
- **Port already in use** — change `PORT` in `apps/api/.env` and `NEXT_PUBLIC_API_URL` in `apps/web/.env.local`.
- **CORS errors** — make sure `CORS_ORIGIN` in api `.env` matches your web URL.
