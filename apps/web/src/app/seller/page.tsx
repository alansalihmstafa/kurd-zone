"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Package, ShoppingBag, BarChart3, Plus, MessageSquare } from "lucide-react";
import { api, formatIQD } from "@/lib/api";
import { useApp } from "@/lib/store";
import { DashboardShell } from "@/components/dashboard-shell";

export default function SellerDashboard() {
  const router = useRouter();
  const { token, user } = useApp();
  const [seller, setSeller] = useState<any>(null);

  useEffect(() => {
    if (!token) { router.push("/login"); return; }
    if (user && user.role !== "SELLER" && user.role !== "ADMIN") { router.push("/sell"); return; }
    api<{ seller: any }>("/sellers/me", { token }).then((d) => setSeller(d.seller)).catch(() => {});
  }, [token, user, router]);

  const products = seller?.products ?? [];
  const totalRevenue = products.reduce((s: number, p: any) => s + Number(p.basePrice) * (p.soldCount ?? 0), 0);

  return (
    <DashboardShell title="Seller center" nav={[
      { href: "/seller",          label: "Overview",  icon: <BarChart3 className="h-4 w-4" /> },
      { href: "/seller/products", label: "Products",  icon: <Package className="h-4 w-4" /> },
      { href: "/seller/orders",   label: "Orders",    icon: <ShoppingBag className="h-4 w-4" /> },
      { href: "/seller/messages", label: "Messages",  icon: <MessageSquare className="h-4 w-4" /> },
    ]}>
      <div className="space-y-4">
        <div className="card p-6">
          <h1 className="font-display text-xl font-bold">{seller?.storeName ?? "Your store"}</h1>
          <p className="text-sm text-muted">{seller?.verified ? "Verified seller" : "Pending verification"}</p>
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          <Stat label="Products"     value={products.length} />
          <Stat label="Units sold"   value={products.reduce((s: number, p: any) => s + (p.soldCount ?? 0), 0)} />
          <Stat label="Est. revenue" value={formatIQD(totalRevenue)} />
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Your products</h3>
            <Link href="/seller/products/new" className="btn-primary"><Plus className="h-4 w-4" /> New product</Link>
          </div>
          <div className="mt-3 divide-y divide-border">
            {products.length === 0 && <p className="text-sm text-muted py-6 text-center">No products yet.</p>}
            {products.slice(0, 10).map((p: any) => (
              <div key={p.id} className="py-3 flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-panel2 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {p.images?.[0] && <img src={p.images[0]} alt="" className="h-full w-full object-cover" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium line-clamp-1">{p.title}</div>
                  <div className="text-xs text-muted">Stock: {p.stock} · Sold: {p.soldCount}</div>
                </div>
                <div className="font-bold text-brand-400">{formatIQD(p.basePrice)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

function Stat({ label, value }: { label: string; value: any }) {
  return <div className="card p-4"><div className="text-xs text-muted">{label}</div><div className="text-2xl font-bold text-brand-400 mt-1">{value}</div></div>;
}
