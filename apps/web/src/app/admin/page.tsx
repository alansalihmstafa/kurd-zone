"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Users, Store, Package, ShoppingBag, TrendingUp } from "lucide-react";
import { api, formatIQD } from "@/lib/api";
import { useApp } from "@/lib/store";
import { DashboardShell } from "@/components/dashboard-shell";

export default function AdminDashboard() {
  const router = useRouter();
  const { token, user } = useApp();
  const [stats, setStats] = useState<any>(null);
  const [sellers, setSellers] = useState<any[]>([]);

  useEffect(() => {
    if (!token) { router.push("/login"); return; }
    if (user && user.role !== "ADMIN") { router.push("/"); return; }
    api<any>("/admin/stats", { token }).then(setStats).catch(() => {});
    api<{ items: any[] }>("/admin/sellers", { token }).then((d) => setSellers(d.items)).catch(() => {});
  }, [token, user, router]);

  async function approve(id: string) {
    await api(`/admin/sellers/${id}/approve`, { method: "POST", token });
    const d = await api<{ items: any[] }>("/admin/sellers", { token });
    setSellers(d.items);
  }

  return (
    <DashboardShell title="Admin" nav={[
      { href: "/admin",         label: "Overview", icon: <TrendingUp className="h-4 w-4" /> },
      { href: "/admin/sellers", label: "Sellers",  icon: <Store className="h-4 w-4" /> },
      { href: "/admin/users",   label: "Users",    icon: <Users className="h-4 w-4" /> },
      { href: "/admin/products",label: "Products", icon: <Package className="h-4 w-4" /> },
      { href: "/admin/orders",  label: "Orders",   icon: <ShoppingBag className="h-4 w-4" /> },
    ]}>
      <h1 className="font-display text-xl font-bold mb-4">Marketplace overview</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <Stat label="Users" value={stats?.users ?? "—"} />
        <Stat label="Sellers" value={stats?.sellers ?? "—"} />
        <Stat label="Products" value={stats?.products ?? "—"} />
        <Stat label="Orders" value={stats?.orders ?? "—"} />
        <Stat label="Revenue" value={stats ? formatIQD(stats.revenue || 0) : "—"} />
      </div>

      <div className="card p-5 mt-4">
        <h3 className="font-semibold mb-3">Pending sellers</h3>
        <div className="divide-y divide-border">
          {sellers.filter((s) => s.status === "PENDING").length === 0 && <p className="text-sm text-muted py-4">No pending sellers.</p>}
          {sellers.filter((s) => s.status === "PENDING").map((s) => (
            <div key={s.id} className="py-3 flex items-center gap-3">
              <div className="flex-1">
                <div className="font-medium">{s.storeName}</div>
                <div className="text-xs text-muted">{s.user?.email}</div>
              </div>
              <button onClick={() => approve(s.id)} className="btn-primary">Approve</button>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}

function Stat({ label, value }: { label: string; value: any }) {
  return <div className="card p-4"><div className="text-xs text-muted">{label}</div><div className="text-2xl font-bold text-brand-400 mt-1">{value}</div></div>;
}
