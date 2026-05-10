"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CreditCard, Banknote, MapPin, Loader2, CheckCircle2 } from "lucide-react";
import { api, formatIQD } from "@/lib/api";
import { useApp } from "@/lib/store";
import { KURDISTAN_CITIES } from "@kurdzone/shared";

export default function CheckoutPage() {
  const { token } = useApp();
  const router = useRouter();
  const [cart, setCart] = useState<any>(null);
  const [me, setMe] = useState<any>(null);
  const [method, setMethod] = useState<"COD" | "STRIPE">("COD");
  const [addr, setAddr] = useState({ fullName: "", phone: "", city: "erbil", area: "", street: "", landmark: "" });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<any>(null);

  useEffect(() => {
    if (!token) { router.push("/login?next=/checkout"); return; }
    Promise.all([
      api<{ cart: any }>("/cart", { token }),
      api<{ user: any }>("/auth/me", { token }),
    ]).then(([c, m]) => {
      setCart(c.cart); setMe(m.user);
      const def = m.user.addresses?.find((a: any) => a.isDefault) ?? m.user.addresses?.[0];
      if (def) setAddr({ fullName: def.fullName, phone: def.phone, city: def.city.slug, area: def.area, street: def.street, landmark: def.landmark ?? "" });
      else if (m.user.name) setAddr((p) => ({ ...p, fullName: m.user.name }));
    });
  }, [token, router]);

  const items = cart?.items ?? [];
  const subtotal = items.reduce((s: number, i: any) => s + Number(i.product.basePrice) * i.quantity, 0);
  const shipping = subtotal > 100000 ? 0 : 5000;
  const total = subtotal + shipping;

  async function placeOrder() {
    setSubmitting(true);
    try {
      // Always create a fresh address from the form
      const { provinces } = await api<{ provinces: any[] }>("/cities");
      const cityId = provinces.flatMap((p: any) => p.cities).find((c: any) => c.slug === addr.city)?.id;
      if (!cityId) { alert("Please choose a city"); return; }
      const created = await api<{ address: any }>("/users/addresses", {
        method: "POST", token,
        body: JSON.stringify({ ...addr, cityId, isDefault: !me?.addresses?.length }),
      });
      const addressId = created.address.id;
      const res = await api<{ order: any }>("/orders", {
        method: "POST", token,
        body: JSON.stringify({ shippingAddressId: addressId, paymentMethod: method }),
      });
      setDone(res.order);
    } catch (e: any) {
      alert(e.message);
    } finally { setSubmitting(false); }
  }

  if (done) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <CheckCircle2 className="h-16 w-16 text-brand-400 mx-auto mb-3" />
        <h1 className="font-display text-3xl font-bold">Order placed!</h1>
        <p className="text-muted mt-2">Order <span className="text-ink font-medium">{done.number}</span> confirmed.</p>
        <p className="text-muted">Total: <span className="text-brand-400 font-bold">{formatIQD(done.total)}</span> · Payment: {done.paymentMethod === "COD" ? "Cash on Delivery" : "Online"}</p>
        <div className="mt-6 flex gap-3 justify-center">
          <Link href={`/account/orders/${done.id}`} className="btn-primary">Track order</Link>
          <Link href="/products" className="btn-ghost">Continue shopping</Link>
        </div>
      </div>
    );
  }

  if (!cart) return <div className="mx-auto max-w-3xl py-20 text-center"><Loader2 className="h-6 w-6 animate-spin text-brand-400 mx-auto" /></div>;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 grid lg:grid-cols-[1fr_360px] gap-6">
      <div className="space-y-6">
        <h1 className="font-display text-2xl font-bold">Checkout</h1>

        <section className="card p-5">
          <h3 className="font-semibold mb-3 flex items-center gap-2"><MapPin className="h-4 w-4 text-brand-400" /> Shipping address</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            <input className="input" placeholder="Full name" value={addr.fullName} onChange={(e) => setAddr({ ...addr, fullName: e.target.value })} />
            <input className="input" placeholder="Phone" value={addr.phone} onChange={(e) => setAddr({ ...addr, phone: e.target.value })} />
            <select className="input" value={addr.city} onChange={(e) => setAddr({ ...addr, city: e.target.value })}>
              {KURDISTAN_CITIES.map((c) => <option key={c.slug} value={c.slug}>{c.name.en}</option>)}
            </select>
            <input className="input" placeholder="Area / district" value={addr.area} onChange={(e) => setAddr({ ...addr, area: e.target.value })} />
            <input className="input sm:col-span-2" placeholder="Street" value={addr.street} onChange={(e) => setAddr({ ...addr, street: e.target.value })} />
            <input className="input sm:col-span-2" placeholder="Landmark (optional)" value={addr.landmark} onChange={(e) => setAddr({ ...addr, landmark: e.target.value })} />
          </div>
        </section>

        <section className="card p-5">
          <h3 className="font-semibold mb-3">Payment method</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            <button onClick={() => setMethod("COD")} className={`card p-4 text-left ${method === "COD" ? "border-brand-500" : ""}`}>
              <Banknote className="h-5 w-5 text-brand-400 mb-1" />
              <div className="font-semibold">Cash on Delivery</div>
              <div className="text-xs text-muted">Pay the driver when your order arrives.</div>
            </button>
            <button onClick={() => setMethod("STRIPE")} className={`card p-4 text-left ${method === "STRIPE" ? "border-brand-500" : ""}`}>
              <CreditCard className="h-5 w-5 text-brand-400 mb-1" />
              <div className="font-semibold">Card / Apple Pay / Google Pay</div>
              <div className="text-xs text-muted">Secure online payment via Stripe.</div>
            </button>
          </div>
        </section>
      </div>

      <aside className="card p-5 h-fit lg:sticky lg:top-24 space-y-3">
        <h3 className="font-semibold">Order summary</h3>
        {items.map((it: any) => (
          <div key={it.id} className="text-sm flex justify-between gap-2">
            <span className="line-clamp-1">{it.product.title} × {it.quantity}</span>
            <span>{formatIQD(Number(it.product.basePrice) * it.quantity)}</span>
          </div>
        ))}
        <div className="border-t border-border pt-3 space-y-1">
          <Row label="Subtotal" value={formatIQD(subtotal)} />
          <Row label="Shipping" value={shipping === 0 ? "Free" : formatIQD(shipping)} />
        </div>
        <div className="border-t border-border pt-3 flex justify-between font-bold text-lg">
          <span>Total</span><span className="text-brand-400">{formatIQD(total)}</span>
        </div>
        <button disabled={submitting || items.length === 0} onClick={placeOrder} className="btn-primary w-full">
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null} Place order
        </button>
        <p className="text-xs text-muted">By placing your order, you agree to Kurd Zone's Terms and Privacy.</p>
      </aside>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between text-sm"><span className="text-muted">{label}</span><span>{value}</span></div>;
}
