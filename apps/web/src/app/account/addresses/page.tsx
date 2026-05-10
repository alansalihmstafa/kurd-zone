"use client";
import { useEffect, useState } from "react";
import { Trash2, MapPin } from "lucide-react";
import { api } from "@/lib/api";
import { useApp } from "@/lib/store";
import { DashboardShell } from "@/components/dashboard-shell";
import { KURDISTAN_CITIES } from "@kurdzone/shared";

export default function AddressesPage() {
  const { token } = useApp();
  const [items, setItems] = useState<any[]>([]);
  const [provinces, setProvinces] = useState<any[]>([]);
  const [form, setForm] = useState({ fullName: "", phone: "", city: "erbil", area: "", street: "", landmark: "" });

  async function load() {
    const d = await api<{ items: any[] }>("/users/addresses", { token });
    setItems(d.items);
  }
  useEffect(() => {
    if (!token) return;
    load();
    api<{ provinces: any[] }>("/cities").then((d) => setProvinces(d.provinces));
  }, [token]);

  async function add(e: any) {
    e.preventDefault();
    const cityId = provinces.flatMap((p) => p.cities).find((c: any) => c.slug === form.city)?.id;
    if (!cityId) return;
    await api("/users/addresses", { method: "POST", token, body: JSON.stringify({ ...form, cityId, isDefault: items.length === 0 }) });
    setForm({ fullName: "", phone: "", city: "erbil", area: "", street: "", landmark: "" });
    load();
  }
  async function remove(id: string) { await api(`/users/addresses/${id}`, { method: "DELETE", token }); load(); }

  return (
    <DashboardShell title="My account" nav={[
      { href: "/account", label: "Overview" },
      { href: "/account/orders", label: "Orders" },
      { href: "/account/addresses", label: "Addresses" },
      { href: "/account/wishlist", label: "Wishlist" },
    ]}>
      <h1 className="font-display text-xl font-bold mb-4">Addresses</h1>

      <div className="space-y-3">
        {items.map((a) => (
          <div key={a.id} className="card p-4 flex items-start gap-3">
            <MapPin className="h-5 w-5 text-brand-400 mt-1" />
            <div className="flex-1">
              <div className="font-semibold">{a.fullName} · {a.phone}</div>
              <div className="text-sm text-muted">{a.city.nameEn} · {a.area} · {a.street}{a.landmark ? ` · ${a.landmark}` : ""}</div>
            </div>
            {a.isDefault && <span className="chip text-brand-400 border-brand-500/40">Default</span>}
            <button onClick={() => remove(a.id)} className="text-muted hover:text-red-400"><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>

      <form onSubmit={add} className="card p-5 mt-5 space-y-3">
        <h3 className="font-semibold">Add new address</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          <input className="input" placeholder="Full name" required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
          <input className="input" placeholder="Phone" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <select className="input" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })}>
            {KURDISTAN_CITIES.map((c) => <option key={c.slug} value={c.slug}>{c.name.en}</option>)}
          </select>
          <input className="input" placeholder="Area" required value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} />
          <input className="input sm:col-span-2" placeholder="Street" required value={form.street} onChange={(e) => setForm({ ...form, street: e.target.value })} />
          <input className="input sm:col-span-2" placeholder="Landmark (optional)" value={form.landmark} onChange={(e) => setForm({ ...form, landmark: e.target.value })} />
        </div>
        <button className="btn-primary">Save address</button>
      </form>
    </DashboardShell>
  );
}
