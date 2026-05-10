"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Trash2, ArrowRight, Loader2 } from "lucide-react";
import { api, formatIQD } from "@/lib/api";
import { useApp } from "@/lib/store";

export default function CartPage() {
  const { token } = useApp();
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) { setLoading(false); return; }
    api<{ cart: any }>("/cart", { token }).then((d) => setCart(d.cart)).finally(() => setLoading(false));
  }, [token]);

  async function update(itemId: string, quantity: number) {
    await api(`/cart/items/${itemId}`, { method: "PATCH", token, body: JSON.stringify({ quantity }) });
    const d = await api<{ cart: any }>("/cart", { token });
    setCart(d.cart);
  }
  async function remove(itemId: string) {
    await api(`/cart/items/${itemId}`, { method: "DELETE", token });
    const d = await api<{ cart: any }>("/cart", { token });
    setCart(d.cart);
  }

  if (!token) {
    return <Center><p>Please <Link className="text-brand-400 underline" href="/login">log in</Link> to view your cart.</p></Center>;
  }
  if (loading) return <Center><Loader2 className="h-6 w-6 animate-spin text-brand-400" /></Center>;
  const items = cart?.items ?? [];
  if (items.length === 0) return <Center><p>Your cart is empty.</p><Link href="/products" className="btn-primary mt-3">Browse products</Link></Center>;

  const subtotal = items.reduce((s: number, i: any) => s + Number(i.product.basePrice) * i.quantity, 0);
  const shipping = subtotal > 100000 ? 0 : 5000;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 grid lg:grid-cols-[1fr_360px] gap-6">
      <div className="space-y-3">
        <h1 className="font-display text-2xl font-bold">Shopping cart</h1>
        {items.map((it: any) => (
          <div key={it.id} className="card p-3 flex gap-3">
            <div className="relative h-24 w-24 rounded-lg overflow-hidden bg-panel2 shrink-0">
              {it.product.images?.[0] && <Image src={it.product.images[0]} alt={it.product.title} fill className="object-cover" sizes="96px" />}
            </div>
            <div className="flex-1 min-w-0">
              <Link href={`/products/${it.product.slug}`} className="font-medium hover:text-brand-400 line-clamp-2">{it.product.title}</Link>
              <div className="text-xs text-muted">Sold by {it.product.seller?.storeName}</div>
              <div className="mt-2 flex items-center gap-3">
                <select value={it.quantity} onChange={(e) => update(it.id, Number(e.target.value))} className="input w-20 py-1.5">
                  {Array.from({ length: 10 }).map((_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
                </select>
                <button onClick={() => remove(it.id)} className="text-muted hover:text-red-400 text-sm flex items-center gap-1">
                  <Trash2 className="h-4 w-4" /> Remove
                </button>
              </div>
            </div>
            <div className="text-right">
              <div className="font-bold text-brand-400">{formatIQD(Number(it.product.basePrice) * it.quantity)}</div>
              <div className="text-xs text-muted">{formatIQD(it.product.basePrice)} each</div>
            </div>
          </div>
        ))}
      </div>

      <aside className="card p-5 h-fit lg:sticky lg:top-24 space-y-3">
        <h3 className="font-semibold">Order summary</h3>
        <Row label="Subtotal" value={formatIQD(subtotal)} />
        <Row label="Shipping" value={shipping === 0 ? "Free" : formatIQD(shipping)} />
        <div className="border-t border-border pt-3 flex justify-between font-bold text-lg">
          <span>Total</span><span className="text-brand-400">{formatIQD(subtotal + shipping)}</span>
        </div>
        <Link href="/checkout" className="btn-primary w-full">Proceed to checkout <ArrowRight className="h-4 w-4" /></Link>
        <p className="text-xs text-muted">Free delivery on orders over 100,000 IQD across Kurdistan.</p>
      </aside>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between text-sm"><span className="text-muted">{label}</span><span>{value}</span></div>;
}
function Center({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-3xl px-4 py-20 text-center text-muted flex flex-col items-center">{children}</div>;
}
