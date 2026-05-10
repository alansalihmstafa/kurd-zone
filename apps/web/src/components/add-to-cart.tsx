"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingCart, Zap, Loader2, Heart } from "lucide-react";
import { api } from "@/lib/api";
import { useApp } from "@/lib/store";

export function AddToCart({ productId }: { productId: string }) {
  const { token } = useApp();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function add(buy = false) {
    if (!token) { router.push("/login"); return; }
    setLoading(true);
    try {
      await api("/cart/items", { method: "POST", token, body: JSON.stringify({ productId, quantity: qty }) });
      setDone(true);
      if (buy) router.push("/cart");
    } finally { setLoading(false); }
  }

  async function wishlist() {
    if (!token) { router.push("/login"); return; }
    await api("/wishlist", { method: "POST", token, body: JSON.stringify({ productId }) }).catch(() => {});
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <span className="label">Qty</span>
        <select value={qty} onChange={(e) => setQty(Number(e.target.value))} className="input w-24">
          {Array.from({ length: 10 }).map((_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
        </select>
      </div>
      <button disabled={loading} onClick={() => add(false)} className="btn-gold w-full">
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShoppingCart className="h-4 w-4" />}
        {done ? "Added!" : "Add to cart"}
      </button>
      <button disabled={loading} onClick={() => add(true)} className="btn-primary w-full">
        <Zap className="h-4 w-4" /> Buy now
      </button>
      <button onClick={wishlist} className="btn-ghost w-full">
        <Heart className="h-4 w-4" /> Add to wishlist
      </button>
    </div>
  );
}
