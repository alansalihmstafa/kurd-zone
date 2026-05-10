"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { useApp } from "@/lib/store";
import { Logo } from "@/components/logo";
import { Loader2 } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const { setAuth } = useApp();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [role, setRole] = useState<"CUSTOMER" | "SELLER">("CUSTOMER");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: any) {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      const res = await api<{ token: string; user: any }>("/auth/register", {
        method: "POST", body: JSON.stringify({ ...form, role }),
      });
      setAuth(res.token, res.user);
      router.push("/");
    } catch (e: any) { setError(e.message); } finally { setLoading(false); }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="card p-8">
        <div className="flex justify-center mb-5"><Logo /></div>
        <h1 className="font-display text-2xl font-bold text-center">Create your account</h1>
        <p className="text-sm text-muted text-center">Join the marketplace of Kurdistan</p>

        <div className="mt-5 grid grid-cols-2 gap-2">
          <button onClick={() => setRole("CUSTOMER")} className={`card p-3 text-center text-sm ${role === "CUSTOMER" ? "border-brand-500 text-brand-400" : ""}`}>Buyer</button>
          <button onClick={() => setRole("SELLER")} className={`card p-3 text-center text-sm ${role === "SELLER" ? "border-brand-500 text-brand-400" : ""}`}>Seller</button>
        </div>

        <form onSubmit={submit} className="space-y-3 mt-4">
          <input className="input" placeholder="Full name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="input" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="input" placeholder="Phone (+964...)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <input className="input" placeholder="Password (min 6)" type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          {error && <div className="text-sm text-red-400">{error}</div>}
          <button disabled={loading} className="btn-primary w-full">{loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Create account"}</button>
        </form>

        <p className="text-sm text-center mt-5 text-muted">
          Already have an account? <Link href="/login" className="text-brand-400">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
