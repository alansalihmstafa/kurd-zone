import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { LocaleHtml } from "@/components/locale-html";

export const metadata: Metadata = {
  title: { default: "Kurd Zone — Kurdistan's Marketplace", template: "%s · Kurd Zone" },
  description: "Buy and sell across Kurdistan. Premium electronics, fashion, home, and more — with Cash on Delivery and fast shipping.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  openGraph: {
    title: "Kurd Zone",
    description: "Kurdistan's premium marketplace.",
    type: "website",
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ckb" dir="rtl" suppressHydrationWarning>
      <body>
        <LocaleHtml />
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
