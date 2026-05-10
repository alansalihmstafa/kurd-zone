"use client";
import Link from "next/link";
import { useState } from "react";
import { MapPin, Search, ShoppingCart, User, Globe, Menu, X, Store } from "lucide-react";
import { Logo } from "./logo";
import { useApp } from "@/lib/store";
import { LOCALES, t, type Locale } from "@/lib/i18n";
import { KURDISTAN_CITIES } from "@kurdzone/shared";
import { cn } from "@/lib/cn";

export function Header() {
  const { locale, setLocale, city, setCity, user } = useApp();
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const cityObj = KURDISTAN_CITIES.find((c) => c.slug === city) ?? KURDISTAN_CITIES[0];

  return (
    <header className="sticky top-0 z-50 bg-bg/80 backdrop-blur border-b border-border">
      {/* top bar */}
      <div className="bg-gradient-to-r from-brand-800/40 via-bg to-brand-800/40 text-xs text-muted">
        <div className="mx-auto max-w-7xl px-4 py-1.5 flex items-center justify-between">
          <span>Free delivery on orders over 100,000 IQD across Kurdistan</span>
          <div className="hidden sm:flex items-center gap-3">
            <Link href="/sell" className="hover:text-ink">{t(locale, "nav.sell")}</Link>
            <span>·</span>
            <Link href="/help" className="hover:text-ink">Help</Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-3">
        <button onClick={() => setOpen(true)} className="lg:hidden btn-ghost p-2"><Menu className="h-5 w-5" /></button>

        <Link href="/" className="shrink-0"><Logo /></Link>

        {/* deliver-to */}
        <div className="relative hidden md:block">
          <button onClick={() => setCityOpen((v) => !v)} className="btn-ghost px-3 py-2 text-left">
            <MapPin className="h-4 w-4 text-brand-400" />
            <div className="leading-tight">
              <div className="text-[10px] text-muted">{t(locale, "nav.deliverTo")}</div>
              <div className="text-sm font-semibold">{(cityObj.name as any)[locale] ?? cityObj.name.en}</div>
            </div>
          </button>
          {cityOpen && (
            <div className="absolute mt-2 w-72 max-h-80 overflow-auto card p-2 z-50">
              {KURDISTAN_CITIES.map((c) => (
                <button key={c.slug} onClick={() => { setCity(c.slug); setCityOpen(false); }}
                  className={cn("w-full text-left px-3 py-2 rounded-lg hover:bg-panel2", c.slug === city && "bg-panel2 text-brand-400")}>
                  <div className="text-sm font-medium">{c.name.en}</div>
                  <div className="text-xs text-muted">{c.name.ar} · {c.name.ckb}</div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* search */}
        <form action="/products" className="flex-1 max-w-3xl">
          <div className="flex items-stretch rounded-xl overflow-hidden border border-border bg-panel2 focus-within:ring-2 focus-within:ring-brand-500/40">
            <select className="bg-panel2 border-r border-border text-xs text-muted px-3 hidden md:block">
              <option>All</option>
              {["Electronics","Phones","Gaming","Fashion","Home","Beauty"].map((c) => <option key={c}>{c}</option>)}
            </select>
            <input name="q" placeholder={t(locale, "nav.searchPlaceholder")} className="flex-1 bg-transparent px-3.5 py-2.5 outline-none text-ink placeholder:text-muted" />
            <button className="px-4 bg-brand-grad text-white"><Search className="h-5 w-5" /></button>
          </div>
        </form>

        {/* lang */}
        <div className="relative">
          <button onClick={() => setLangOpen((v) => !v)} className="btn-ghost p-2"><Globe className="h-5 w-5" /></button>
          {langOpen && (
            <div className="absolute right-0 mt-2 w-52 card p-2 z-50">
              {LOCALES.map((l) => (
                <button key={l.code} onClick={() => { setLocale(l.code as Locale); setLangOpen(false); }}
                  className={cn("w-full text-left px-3 py-2 rounded-lg hover:bg-panel2", l.code === locale && "bg-panel2 text-brand-400")}>
                  {l.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <Link href={user ? "/account" : "/login"} className="hidden sm:flex btn-ghost px-3 py-2">
          <User className="h-4 w-4" />
          <div className="leading-tight">
            <div className="text-[10px] text-muted">Hello{user ? `, ${user.name?.split(" ")[0]}` : ""}</div>
            <div className="text-sm font-semibold">{t(locale, "nav.account")}</div>
          </div>
        </Link>

        <Link href="/account/orders" className="hidden lg:block btn-ghost px-3 py-2 text-sm">{t(locale, "nav.orders")}</Link>

        <Link href="/cart" className="relative btn-ghost px-3 py-2">
          <ShoppingCart className="h-5 w-5" />
          <span className="hidden sm:inline">{t(locale, "nav.cart")}</span>
        </Link>
      </div>

      {/* secondary nav */}
      <nav className="border-t border-border bg-panel/60">
        <div className="mx-auto max-w-7xl px-4 py-2 flex items-center gap-1 overflow-x-auto text-sm">
          <Link href="/products" className="px-3 py-1.5 rounded-lg hover:bg-panel2 whitespace-nowrap">All</Link>
          {["phones","electronics","gaming","fashion","home","beauty","sports","cars","real-estate"].map((s) => (
            <Link key={s} href={`/products?category=${s}`} className="px-3 py-1.5 rounded-lg hover:bg-panel2 whitespace-nowrap capitalize">{s.replace("-", " ")}</Link>
          ))}
          <Link href="/sell" className="ml-auto chip text-brand-400 border-brand-500/40">
            <Store className="h-3.5 w-3.5" /> {t(locale, "nav.sell")}
          </Link>
        </div>
      </nav>

      {/* mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/60" onClick={() => setOpen(false)}>
          <div onClick={(e) => e.stopPropagation()} className="absolute left-0 top-0 h-full w-80 bg-panel border-r border-border p-4">
            <div className="flex items-center justify-between mb-4"><Logo /><button onClick={() => setOpen(false)}><X className="h-5 w-5" /></button></div>
            <div className="space-y-1 text-sm">
              {["All","Phones","Electronics","Gaming","Fashion","Home","Beauty","Sports","Cars"].map((s) => (
                <Link key={s} href={`/products${s === "All" ? "" : `?category=${s.toLowerCase()}`}`} onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg hover:bg-panel2">{s}</Link>
              ))}
              <Link href="/sell" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-brand-400">{t(locale, "nav.sell")}</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
