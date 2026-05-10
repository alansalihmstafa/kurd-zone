"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { api } from "@/lib/api";
import { useApp } from "@/lib/store";
import { CATEGORIES } from "@kurdzone/shared";

export default function NewProductPage() {
  const { token } = useApp();
  const router = useRouter();
  const [form, setForm] = useState({
    title: "", description: "", brand: "", basePrice: "", compareAtPrice: "", stock: "10",
    categorySlug: "electronics", imagesText: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800",
  });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => { if (!token) router.push("/login"); }, [token, router]);

  async function submit(e: any) {
    e.preventDefault();
    setLoading(true); setErr(null);
    try {
      const images = form.imagesText.split("\n").map((s) => s.trim()).filter(Boolean);
      const res = await api<{ product: any }>("/products", {
        method: "POST", token,
        body: JSON.stringify({
          title: form.title, description: form.description, brand: form.brand || undefined,
          basePrice: Number(form.basePrice), compareAtPrice: form.compareAtPrice ? Number(form.compareAtPrice) : undefined,
          stock: Number(form.stock), images, categorySlug: form.categorySlug,
        }),
      });
      router.push(`/products/${res.product.slug}`);
    } catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="font-display text-2xl font-bold mb-4">Create new product</h1>
      <form onSubmit={submit} className="card p-6 space-y-3">
        <input className="input" placeholder="Title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <textarea className="input min-h-[120px]" placeholder="Description" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <div className="grid grid-cols-2 gap-3">
          <input className="input" placeholder="Brand" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} />
          <select className="input" value={form.categorySlug} onChange={(e) => setForm({ ...form, categorySlug: e.target.value })}>
            {CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.name.en}</option>)}
          </select>
          <input className="input" placeholder="Price (IQD)" type="number" required value={form.basePrice} onChange={(e) => setForm({ ...form, basePrice: e.target.value })} />
          <input className="input" placeholder="Compare-at (optional)" type="number" value={form.compareAtPrice} onChange={(e) => setForm({ ...form, compareAtPrice: e.target.value })} />
          <input className="input" placeholder="Stock" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
        </div>
        <textarea className="input" placeholder="Image URLs (one per line)" value={form.imagesText} onChange={(e) => setForm({ ...form, imagesText: e.target.value })} />
        {err && <div className="text-sm text-red-400">{err}</div>}
        <button disabled={loading} className="btn-primary w-full">{loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Publish product"}</button>
      </form>
    </div>
  );
}
