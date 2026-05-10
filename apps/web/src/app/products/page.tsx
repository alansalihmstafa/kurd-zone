import Link from "next/link";
import { api } from "@/lib/api";
import { ProductCard, type ProductCardData } from "@/components/product-card";
import { CATEGORIES } from "@kurdzone/shared";

export const dynamic = "force-dynamic";

export default async function ProductsPage({ searchParams }: { searchParams: Record<string, string | undefined> }) {
  const query = {
    q: searchParams.q,
    category: searchParams.category,
    sort: searchParams.sort ?? "newest",
    minPrice: searchParams.minPrice,
    maxPrice: searchParams.maxPrice,
    rating: searchParams.rating,
    page: searchParams.page,
    limit: 24,
  };
  let data: { items: ProductCardData[]; total: number; page: number; pages: number } = { items: [], total: 0, page: 1, pages: 1 };
  try { data = await api("/products", { query }); } catch {}

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 grid lg:grid-cols-[260px_1fr] gap-6">
      <aside className="card p-4 h-fit sticky top-24 hidden lg:block">
        <h3 className="font-semibold mb-3">Categories</h3>
        <div className="space-y-1 text-sm">
          <Link href="/products" className="block px-2 py-1.5 rounded hover:bg-panel2">All</Link>
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/products?category=${c.slug}`} className={`block px-2 py-1.5 rounded hover:bg-panel2 ${searchParams.category === c.slug ? "bg-panel2 text-brand-400" : ""}`}>
              {c.name.en}
            </Link>
          ))}
        </div>
        <h3 className="font-semibold mt-5 mb-3">Price (IQD)</h3>
        <form className="space-y-2">
          <input name="q" defaultValue={searchParams.q} placeholder="Search" className="input" />
          <div className="flex gap-2">
            <input name="minPrice" defaultValue={searchParams.minPrice} placeholder="Min" className="input" />
            <input name="maxPrice" defaultValue={searchParams.maxPrice} placeholder="Max" className="input" />
          </div>
          {searchParams.category && <input type="hidden" name="category" value={searchParams.category} />}
          <button className="btn-primary w-full">Apply</button>
        </form>
        <h3 className="font-semibold mt-5 mb-3">Rating</h3>
        <div className="flex flex-wrap gap-1">
          {[5,4,3,2].map((r) => (
            <Link key={r} href={`/products?rating=${r}`} className="chip hover:border-brand-500/40">{r}★ &amp; up</Link>
          ))}
        </div>
      </aside>

      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold font-display">{searchParams.category ? `Category: ${searchParams.category}` : searchParams.q ? `Results for "${searchParams.q}"` : "All products"}</h1>
            <p className="text-sm text-muted">{data.total} results</p>
          </div>
          <form>
            <select name="sort" defaultValue={query.sort} className="input">
              <option value="newest">Newest</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="rating">Top rated</option>
              <option value="popular">Most popular</option>
            </select>
          </form>
        </div>

        {data.items.length === 0 ? (
          <div className="card p-10 text-center text-muted">No products found.</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {data.items.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}
          </div>
        )}
      </section>
    </div>
  );
}
