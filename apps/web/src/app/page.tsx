import Link from "next/link";
import { api } from "@/lib/api";
import { ProductCard, type ProductCardData } from "@/components/product-card";
import { CATEGORIES } from "@kurdzone/shared";
import { ArrowRight, Flame, Sparkles, TrendingUp, Zap, ShieldCheck, Truck, BadgeCheck, Headphones } from "lucide-react";

export const dynamic = "force-dynamic";

async function getProducts(query: Record<string, any> = {}) {
  try {
    const data = await api<{ items: ProductCardData[] }>("/products", { query });
    return data.items;
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const [featured, trending, bestsellers] = await Promise.all([
    getProducts({ featured: true, limit: 12 }),
    getProducts({ sort: "popular", limit: 12 }),
    getProducts({ sort: "rating", limit: 12 }),
  ]);

  return (
    <div className="bg-bg">
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero-grad border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-14 lg:py-20 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="chip mb-4 text-brand-400 border-brand-500/40">
              <Sparkles className="h-3.5 w-3.5" /> The marketplace of Kurdistan
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Buy. Sell. Deliver — across <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">all Kurdistan</span>.
            </h1>
            <p className="mt-4 text-muted max-w-xl">
              Premium electronics, fashion, home & more — with Cash on Delivery, secure online payment, and free shipping over 100,000 IQD.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/products" className="btn-primary">Shop now <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/sell" className="btn-gold">Become a seller</Link>
            </div>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl">
              <Trust icon={<Truck className="h-4 w-4" />} label="Fast delivery" />
              <Trust icon={<BadgeCheck className="h-4 w-4" />} label="Verified sellers" />
              <Trust icon={<ShieldCheck className="h-4 w-4" />} label="Secure payments" />
              <Trust icon={<Headphones className="h-4 w-4" />} label="24/7 support" />
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[5/4] rounded-3xl overflow-hidden bg-panel border border-border shadow-card">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(31,157,84,.4),transparent_60%)]" />
              <div className="absolute -inset-1 bg-brand-grad opacity-20 blur-3xl" />
              <div className="relative h-full grid grid-cols-3 gap-3 p-4">
                {["https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600",
                  "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600",
                  "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600",
                  "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600",
                  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
                  "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600",
                ].map((src, i) => (
                  <div key={i} className={`relative rounded-2xl overflow-hidden bg-panel2 ${i === 0 ? "row-span-2" : ""} ${i === 3 ? "col-span-2" : ""} animate-floaty`} style={{ animationDelay: `${i * 0.6}s` }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <Section title="Shop by category" subtitle="Everything from phones to real estate">
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {CATEGORIES.slice(0, 16).map((c) => (
            <Link key={c.slug} href={`/products?category=${c.slug}`}
              className="card flex flex-col items-center justify-center gap-2 p-4 hover:border-brand-500/40 hover:-translate-y-0.5 transition">
              <div className="h-10 w-10 rounded-xl bg-brand-grad/20 border border-brand-500/30 flex items-center justify-center text-brand-400">
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="text-xs font-medium text-center">{c.name.en}</span>
            </Link>
          ))}
        </div>
      </Section>

      {/* FLASH DEALS */}
      <Section title="Flash deals" subtitle="Limited-time prices, while stock lasts" icon={<Zap className="h-5 w-5 text-gold" />} href="/products?sort=price-asc">
        <Grid items={featured} />
      </Section>

      {/* TRENDING */}
      <Section title="Trending in Kurdistan" subtitle="What everyone's buying right now" icon={<TrendingUp className="h-5 w-5 text-brand-400" />} href="/products?sort=popular">
        <Grid items={trending} />
      </Section>

      {/* BEST SELLERS */}
      <Section title="Best sellers" subtitle="Top-rated by customers" icon={<Flame className="h-5 w-5 text-orange-400" />} href="/products?sort=rating">
        <Grid items={bestsellers} />
      </Section>

      {/* SELLER CTA */}
      <section className="mx-auto max-w-7xl px-4 my-16">
        <div className="card relative overflow-hidden p-8 lg:p-12 grid lg:grid-cols-2 gap-8 items-center">
          <div className="absolute -inset-1 bg-brand-grad opacity-20 blur-3xl pointer-events-none" />
          <div className="relative">
            <h3 className="font-display text-3xl lg:text-4xl font-bold">Sell on Kurd Zone</h3>
            <p className="mt-3 text-muted max-w-lg">Reach millions across Kurdistan. Free signup, simple tools, transparent commissions, and instant payouts.</p>
            <div className="mt-5 flex gap-3">
              <Link href="/sell" className="btn-primary">Start selling <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/sell/learn" className="btn-ghost">Learn more</Link>
            </div>
          </div>
          <div className="relative grid grid-cols-3 gap-3">
            {["10K+","All cities","24/7"].map((s, i) => (
              <div key={i} className="card p-4 text-center">
                <div className="text-2xl font-bold text-brand-400">{s}</div>
                <div className="text-xs text-muted">{["Sellers","Coverage","Support"][i]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Trust({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 text-sm text-ink/90">
      <span className="h-8 w-8 rounded-lg bg-panel2 border border-border flex items-center justify-center text-brand-400">{icon}</span>
      {label}
    </div>
  );
}

function Section({ title, subtitle, children, icon, href }: { title: string; subtitle?: string; children: React.ReactNode; icon?: React.ReactNode; href?: string }) {
  return (
    <section className="mx-auto max-w-7xl px-4 my-12">
      <div className="flex items-end justify-between mb-5">
        <div>
          <h2 className="font-display text-2xl font-bold flex items-center gap-2">{icon}{title}</h2>
          {subtitle && <p className="text-sm text-muted mt-1">{subtitle}</p>}
        </div>
        {href && <Link href={href} className="text-sm text-brand-400 hover:underline flex items-center gap-1">View all <ArrowRight className="h-4 w-4" /></Link>}
      </div>
      {children}
    </section>
  );
}

function Grid({ items }: { items: ProductCardData[] }) {
  if (!items?.length) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {Array.from({ length: 6 }).map((_, i) => <div key={i} className="card aspect-[3/4] shimmer" />)}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {items.slice(0, 12).map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}
    </div>
  );
}
