"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

export interface NavItem { href: string; label: string; icon?: React.ReactNode }

export function DashboardShell({ title, nav, children }: { title: string; nav: NavItem[]; children: React.ReactNode }) {
  const path = usePathname();
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 grid lg:grid-cols-[240px_1fr] gap-6">
      <aside className="card p-3 h-fit lg:sticky lg:top-24">
        <div className="px-2 py-1 text-xs uppercase tracking-wider text-muted">{title}</div>
        <nav className="mt-2 space-y-1">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}
              className={cn("flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-panel2",
                path === n.href ? "bg-panel2 text-brand-400" : "text-ink/90")}>
              {n.icon} {n.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main>{children}</main>
    </div>
  );
}
