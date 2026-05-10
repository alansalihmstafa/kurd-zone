"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Truck, Navigation, CheckCircle2, Banknote } from "lucide-react";
import { api, formatIQD } from "@/lib/api";
import { useApp } from "@/lib/store";
import { DashboardShell } from "@/components/dashboard-shell";

export default function DriverDashboard() {
  const router = useRouter();
  const { token, user } = useApp();
  const [items, setItems] = useState<any[]>([]);

  async function load() {
    const d = await api<{ items: any[] }>("/driver/available", { token });
    setItems(d.items);
  }
  useEffect(() => {
    if (!token) { router.push("/login"); return; }
    if (user && user.role !== "DRIVER" && user.role !== "ADMIN") { router.push("/"); return; }
    load();
  }, [token, user, router]);

  async function accept(id: string) { await api(`/driver/shipments/${id}/accept`, { method: "POST", token }); load(); }
  async function setStatus(id: string, status: string, cashCollected = false) {
    await api(`/driver/shipments/${id}/status`, { method: "POST", token, body: JSON.stringify({ status, cashCollected }) });
    load();
  }

  return (
    <DashboardShell title="Driver" nav={[
      { href: "/driver",         label: "Available",  icon: <Truck className="h-4 w-4" /> },
      { href: "/driver/active",  label: "My deliveries", icon: <Navigation className="h-4 w-4" /> },
    ]}>
      <h1 className="font-display text-xl font-bold mb-4">Available shipments</h1>
      <div className="space-y-3">
        {items.length === 0 && <div className="card p-10 text-center text-muted">No shipments available right now.</div>}
        {items.map((s) => (
          <div key={s.id} className="card p-4 flex flex-wrap items-center gap-3">
            <Truck className="h-6 w-6 text-brand-400" />
            <div className="flex-1 min-w-0">
              <div className="font-semibold">{s.order.number}</div>
              <div className="text-xs text-muted">
                {s.order.shippingAddress?.city?.nameEn} · {s.order.shippingAddress?.area} · {formatIQD(s.order.total)}
                {s.order.paymentMethod === "COD" && <span className="ml-2 chip text-gold border-yellow-700/40"><Banknote className="h-3 w-3" /> COD</span>}
              </div>
            </div>
            {!s.driverId ? (
              <button onClick={() => accept(s.id)} className="btn-primary">Accept</button>
            ) : (
              <div className="flex gap-2">
                <button onClick={() => setStatus(s.id, "ON_THE_WAY")} className="btn-ghost">On the way</button>
                <button onClick={() => setStatus(s.id, "DELIVERED", s.order.paymentMethod === "COD")} className="btn-primary"><CheckCircle2 className="h-4 w-4" /> Delivered</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
