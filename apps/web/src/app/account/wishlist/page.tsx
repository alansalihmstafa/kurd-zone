"use client";
import { useEffect, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { api } from "@/lib/api";
import { useApp } from "@/lib/store";
import { DashboardShell } from "@/components/dashboard-shell";

export default function WishlistPage() {
  const { token } = useApp();
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => {
    if (!token) return;
    api<{ items: any[] }>("/wishlist", { token }).then((d) => setItems(d.items.map((i) => i.product)));
  }, [token]);

  return (
    <DashboardShell title="My account" nav={[
      { href: "/account", label: "Overview" },
      { href: "/account/orders", label: "Orders" },
      { href: "/account/addresses", label: "Addresses" },
      { href: "/account/wishlist", label: "Wishlist" },
    ]}>
      <h1 className="font-display text-xl font-bold mb-4">Wishlist</h1>
      {items.length === 0 ? (
        <div className="card p-10 text-center text-muted">Your wishlist is empty.</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {items.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}
        </div>
      )}
    </DashboardShell>
  );
}
