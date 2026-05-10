"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { useApp } from "@/lib/store";
import { Logo } from "@/components/logo";
import { Loader2, Mail, Smartphone, Apple } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const sp = useSearchParams();
  const { setAuth } = useApp();
  const [identifier, setIdentifier] = useState("customer@kurdzone.com");
  const [password, setPassword] = useState("Customer@123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: any) {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      const res = await api<{ token: string; user: any }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ identifier, password }),
      });
      setAuth(res.token, res.user);
      router.push(sp.get("next") ?? "/");
    } catch (e: any) {
      setError(e.message ?? "Login failed");
    } finally { setLoading(false); }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="card p-8">
        <div className="flex justify-center mb-5"><Logo /></div>
        <h1 className="font-display text-2xl font-bold text-center">Welcome back</h1>
        <p className="text-sm text-muted text-center">Sign in to continue shopping</p>

        <form onSubmit={submit} className="space-y-3 mt-6">
          <div>
            <label className="label">Email or phone</label>
            <input className="input" value={identifier} onChange={(e) => setIdentifier(e.target.value)} required />
          </div>
          <div>
            <label className="label">Password</label>
            <input type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          {error && <div className="text-sm text-red-400">{error}</div>}
          <button disabled={loading} className="btn-primary w-full">{loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Sign in"}</button>
        </form>

        <div className="my-5 flex items-center gap-3 text-xs text-muted"><div className="h-px flex-1 bg-border" /> or continue with <div className="h-px flex-1 bg-border" /></div>
        <div className="grid grid-cols-3 gap-2">
          <button className="btn-ghost"><Mail className="h-4 w-4" /> Google</button>
          <button className="btn-ghost"><Apple className="h-4 w-4" /> Apple</button>
          <button className="btn-ghost"><Smartphone className="h-4 w-4" /> Phone</button>
        </div>

        <p className="text-sm text-center mt-5 text-muted">
          New to Kurd Zone? <Link href="/register" className="text-brand-400">Create account</Link>
        </p>
      </div>
    </div>
  );
}
