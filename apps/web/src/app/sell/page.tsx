import Link from "next/link";
import { ArrowRight, BadgeCheck, BarChart3, Globe2, Wallet, Shield } from "lucide-react";

export default function SellPage() {
  return (
    <div className="bg-bg">
      <section className="bg-hero-grad border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center">
          <span className="chip text-brand-400 border-brand-500/40 mb-4">Become a Kurd Zone seller</span>
          <h1 className="font-display text-4xl lg:text-6xl font-bold leading-tight">Sell to <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">millions</span> across Kurdistan.</h1>
          <p className="mt-4 text-muted max-w-2xl mx-auto">From Erbil to Sulaymaniyah, Duhok to Halabja — list your products, manage orders, and grow your business with Kurd Zone.</p>
          <div className="mt-7 flex justify-center gap-3">
            <Link href="/register" className="btn-primary">Start selling for free <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/seller" className="btn-ghost">Go to Seller Center</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { icon: <Wallet className="h-5 w-5" />, title: "Low commissions", body: "Transparent 10% fee with weekly payouts to your bank or wallet." },
          { icon: <Globe2 className="h-5 w-5" />, title: "All-Kurdistan reach", body: "Ship to all major cities and regions with our partner drivers." },
          { icon: <BadgeCheck className="h-5 w-5" />, title: "Verified seller badge", body: "Stand out with verification, trust, and customer reviews." },
          { icon: <BarChart3 className="h-5 w-5" />, title: "Powerful analytics", body: "Real-time sales, traffic, and conversion metrics." },
          { icon: <Shield className="h-5 w-5" />, title: "Buyer protection", body: "Disputes resolved fairly to protect both buyers and sellers." },
          { icon: <ArrowRight className="h-5 w-5" />, title: "Get started in minutes", body: "Sign up, list your products, and start selling today." },
        ].map((f, i) => (
          <div key={i} className="card p-5">
            <div className="h-10 w-10 rounded-xl bg-brand-grad/20 border border-brand-500/30 text-brand-400 flex items-center justify-center">{f.icon}</div>
            <h3 className="font-semibold mt-3">{f.title}</h3>
            <p className="text-sm text-muted mt-1">{f.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
