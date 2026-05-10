import Link from "next/link";
import { Logo } from "./logo";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-panel/40">
      <div className="mx-auto max-w-7xl px-4 py-12 grid gap-8 md:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-muted">Kurdistan's premium online marketplace. Buy & sell across all cities with cash on delivery.</p>
          <div className="mt-4 flex gap-3 text-muted">
            <Facebook className="h-5 w-5 hover:text-brand-400" />
            <Instagram className="h-5 w-5 hover:text-brand-400" />
            <Twitter className="h-5 w-5 hover:text-brand-400" />
            <Youtube className="h-5 w-5 hover:text-brand-400" />
          </div>
        </div>
        <FooterCol title="Get to know us" links={[["About","/about"],["Careers","/careers"],["Blog","/blog"]]} />
        <FooterCol title="Make money with us" links={[["Sell on Kurd Zone","/sell"],["Become a driver","/driver/apply"],["Affiliate","/affiliate"]]} />
        <FooterCol title="Help & support" links={[["Customer service","/help"],["Returns","/returns"],["Track order","/account/orders"],["Contact","/contact"]]} />
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-4 text-xs text-muted flex flex-col sm:flex-row gap-2 justify-between">
          <span>© {new Date().getFullYear()} Kurd Zone. All rights reserved.</span>
          <span>Made with ♥ in Kurdistan · IQD · USD</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h4 className="font-semibold mb-3">{title}</h4>
      <ul className="space-y-2 text-sm text-muted">
        {links.map(([label, href]) => (
          <li key={href}><Link href={href} className="hover:text-ink">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
