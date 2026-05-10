"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Package, Truck, CheckCircle2 } from "lucide-react";
import { api, formatIQD } from "@/lib/api";
import { useApp } from "@/lib/store";
import { DashboardShell } from "@/components/dashboard-shell";

export default function OrdersPage() {
  const { token } = useApp();
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => {
    if (!token) return;
    api<{ items: any[] }>("/orders", { token }).then((d) => setItems(d.items));
  }, [token]);

  return (
    <DashboardShell title="My account" nav={[
      { href: "/account", label: "Overview" },
      { href: "/account/orders", label: "Orders" },
      { href: "/account/addresses", label: "Addresses" },
      { href: "/account/wishlist", label: "Wishlist" },
    ]}>
      <h1 className="font-display text-xl font-bold mb-4">Your orders</h1>
      {items.length === 0 ? (
        <div className="card p-10 text-center text-muted">No orders yet. <Link href="/products" className="text-brand-400">Start shopping</Link>.</div>
      ) : (
        <div className="space-y-3">
          {items.map((o) => (
            <div key={o.id} className="card p-4 flex items-center gap-4">
              <Package className="h-6 w-6 text-brand-400" />
              <div className="flex-1">
                <div className="font-semibold">{o.number}</div>
                <div className="text-xs text-muted">{new Date(o.createdAt).toLocaleString()} · {o.items.length} items · {o.paymentMethod === "COD" ? "Cash on Delivery" : "Online"}</div>
              </div>
              <span className={`chip ${o.status === "DELIVERED" ? "text-brand-400 border-brand-500/40" : ""}`}>
                {o.status === "DELIVERED" ? <CheckCircle2 className="h-3 w-3" /> : <Truck className="h-3 w-3" />} {o.status}
              </span>
              <div className="font-bold text-brand-400">{formatIQD(o.total)}</div>
            </div>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
