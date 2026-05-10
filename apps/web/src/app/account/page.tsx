"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Package, MapPin, Heart, LogOut, User as UserIcon } from "lucide-react";
import { api } from "@/lib/api";
import { useApp } from "@/lib/store";
import { DashboardShell } from "@/components/dashboard-shell";

export default function AccountPage() {
  const router = useRouter();
  const { token, user, setAuth } = useApp();
  const [me, setMe] = useState<any>(user);

  useEffect(() => {
    if (!token) { router.push("/login"); return; }
    api<{ user: any }>("/auth/me", { token }).then((d) => setMe(d.user)).catch(() => {});
  }, [token, router]);

  return (
    <DashboardShell title="My account" nav={[
      { href: "/account",         label: "Overview",  icon: <UserIcon className="h-4 w-4" /> },
      { href: "/account/orders",  label: "Orders",    icon: <Package className="h-4 w-4" /> },
      { href: "/account/addresses", label: "Addresses", icon: <MapPin className="h-4 w-4" /> },
      { href: "/account/wishlist", label: "Wishlist", icon: <Heart className="h-4 w-4" /> },
    ]}>
      <div className="space-y-4">
        <div className="card p-6">
          <h1 className="font-display text-xl font-bold">Hello, {me?.name ?? "there"} 👋</h1>
          <p className="text-sm text-muted mt-1">{me?.email ?? me?.phone}</p>
          <div className="mt-4 grid sm:grid-cols-3 gap-3">
            <Link href="/account/orders" className="card p-4 hover:border-brand-500/40">
              <Package className="h-5 w-5 text-brand-400" />
              <div className="font-semibold mt-2">Your orders</div>
              <div className="text-xs text-muted">Track, return, or buy again</div>
            </Link>
            <Link href="/account/addresses" className="card p-4 hover:border-brand-500/40">
              <MapPin className="h-5 w-5 text-brand-400" />
              <div className="font-semibold mt-2">Addresses</div>
              <div className="text-xs text-muted">Manage delivery addresses</div>
            </Link>
            <Link href="/account/wishlist" className="card p-4 hover:border-brand-500/40">
              <Heart className="h-5 w-5 text-brand-400" />
              <div className="font-semibold mt-2">Wishlist</div>
              <div className="text-xs text-muted">Save items for later</div>
            </Link>
          </div>
          <button onClick={() => { setAuth(null, null); router.push("/"); }} className="btn-ghost mt-5">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </div>
    </DashboardShell>
  );
}
