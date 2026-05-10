"use client";
import Link from "next/link";
import Image from "next/image";
import { Star, ShieldCheck } from "lucide-react";
import { formatIQD } from "@/lib/api";
import { motion } from "framer-motion";

export interface ProductCardData {
  id: string;
  slug: string;
  title: string;
  brand?: string | null;
  basePrice: number | string;
  compareAtPrice?: number | string | null;
  images: string[];
  rating: number;
  reviewCount: number;
  seller?: { storeName: string; verified?: boolean };
}

export function ProductCard({ p, i = 0 }: { p: ProductCardData; i?: number }) {
  const price = Number(p.basePrice);
  const compare = p.compareAtPrice ? Number(p.compareAtPrice) : null;
  const off = compare && compare > price ? Math.round(((compare - price) / compare) * 100) : 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(i * 0.03, 0.3) }}
      className="card group overflow-hidden hover:border-brand-500/40 transition"
    >
      <Link href={`/products/${p.slug}`} className="block">
        <div className="relative aspect-square bg-panel2 overflow-hidden">
          {p.images?.[0] ? (
            <Image src={p.images[0]} alt={p.title} fill className="object-cover transition group-hover:scale-105" sizes="(max-width:768px) 50vw, 25vw" />
          ) : (
            <div className="absolute inset-0 shimmer" />
          )}
          {off > 0 && (
            <span className="absolute top-2 left-2 chip bg-brand-500 text-black border-transparent font-bold">-{off}%</span>
          )}
          {p.seller?.verified && (
            <span className="absolute top-2 right-2 chip"><ShieldCheck className="h-3 w-3 text-brand-400" /> Verified</span>
          )}
        </div>
        <div className="p-3">
          {p.brand && <div className="text-[11px] text-muted">{p.brand}</div>}
          <div className="text-sm font-medium line-clamp-2 min-h-[2.5rem]">{p.title}</div>
          <div className="mt-1 flex items-center gap-1 text-xs">
            <Star className="h-3.5 w-3.5 fill-gold text-gold" />
            <span className="text-ink/90">{p.rating?.toFixed?.(1) ?? "—"}</span>
            <span className="text-muted">({p.reviewCount})</span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-base font-bold text-brand-400">{formatIQD(price)}</span>
            {compare && compare > price && <span className="text-xs text-muted line-through">{formatIQD(compare)}</span>}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
