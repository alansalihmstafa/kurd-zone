import { api, formatIQD } from "@/lib/api";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Star, ShieldCheck, Truck, Package, BadgeCheck } from "lucide-react";
import { AddToCart } from "@/components/add-to-cart";

export const dynamic = "force-dynamic";

export default async function ProductDetail({ params }: { params: { slug: string } }) {
  let product: any;
  try {
    const res = await api<{ product: any }>(`/products/${params.slug}`);
    product = res.product;
  } catch { notFound(); }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 grid lg:grid-cols-[1fr_1fr_320px] gap-8">
      {/* gallery */}
      <div className="card overflow-hidden">
        <div className="relative aspect-square bg-panel2">
          {product.images?.[0] && <Image src={product.images[0]} alt={product.title} fill className="object-cover" sizes="50vw" />}
        </div>
        <div className="grid grid-cols-5 gap-1 p-2">
          {product.images?.slice(0, 5).map((src: string, i: number) => (
            <div key={i} className="relative aspect-square rounded-lg overflow-hidden border border-border">
              <Image src={src} alt="" fill className="object-cover" sizes="100px" />
            </div>
          ))}
        </div>
      </div>

      {/* info */}
      <div>
        {product.brand && <div className="text-xs text-muted">{product.brand}</div>}
        <h1 className="font-display text-2xl lg:text-3xl font-bold">{product.title}</h1>
        <div className="mt-2 flex items-center gap-2 text-sm">
          <Star className="h-4 w-4 fill-gold text-gold" />
          <span>{product.rating?.toFixed?.(1) ?? "—"}</span>
          <span className="text-muted">({product.reviewCount} reviews)</span>
          <span className="text-muted">·</span>
          <span className="text-muted">{product.soldCount}+ sold</span>
        </div>

        <div className="mt-4 card p-4">
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-brand-400">{formatIQD(product.basePrice)}</span>
            {product.compareAtPrice && Number(product.compareAtPrice) > Number(product.basePrice) && (
              <span className="text-muted line-through">{formatIQD(product.compareAtPrice)}</span>
            )}
          </div>
          <div className="mt-2 text-sm text-muted">Inclusive of all taxes · Sold by <span className="text-ink">{product.seller?.storeName}</span> {product.seller?.verified && <BadgeCheck className="inline h-4 w-4 text-brand-400" />}</div>
        </div>

        <div className="mt-5">
          <h3 className="font-semibold mb-2">Description</h3>
          <p className="text-sm text-muted whitespace-pre-line leading-relaxed">{product.description}</p>
        </div>

        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <Spec icon={<Truck className="h-4 w-4" />} label="Free shipping > 100k" />
          <Spec icon={<Package className="h-4 w-4" />} label="In stock" />
          <Spec icon={<ShieldCheck className="h-4 w-4" />} label="Secure payment" />
          <Spec icon={<BadgeCheck className="h-4 w-4" />} label="Verified seller" />
        </div>

        {product.reviews?.length > 0 && (
          <div className="mt-8">
            <h3 className="font-semibold mb-3">Customer reviews</h3>
            <div className="space-y-3">
              {product.reviews.slice(0, 5).map((r: any) => (
                <div key={r.id} className="card p-4">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-medium">{r.user?.name ?? "Customer"}</span>
                    {r.verifiedPurchase && <span className="chip text-brand-400 border-brand-500/40 text-[10px]">Verified purchase</span>}
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`h-3.5 w-3.5 ${i < r.rating ? "fill-gold text-gold" : "text-border"}`} />
                    ))}
                  </div>
                  {r.title && <div className="font-medium mt-1">{r.title}</div>}
                  <p className="text-sm text-muted mt-1">{r.body}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* buy box */}
      <aside className="lg:sticky lg:top-24 h-fit">
        <div className="card p-4 space-y-3">
          <div className="text-2xl font-bold text-brand-400">{formatIQD(product.basePrice)}</div>
          <div className="text-xs text-muted">FREE delivery on orders over 100,000 IQD across Kurdistan.</div>
          <div className="text-sm">In stock: <span className="text-brand-400 font-medium">{product.stock} units</span></div>
          <AddToCart productId={product.id} />
          <ul className="text-xs text-muted space-y-1.5 mt-2">
            <li className="flex items-center gap-2"><Truck className="h-3.5 w-3.5 text-brand-400" /> Delivery to all Kurdistan cities</li>
            <li className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-brand-400" /> Secure transaction</li>
            <li className="flex items-center gap-2"><Package className="h-3.5 w-3.5 text-brand-400" /> Cash on Delivery available</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}

function Spec({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="card p-3 flex items-center gap-2 text-ink/90">
      <span className="text-brand-400">{icon}</span> <span>{label}</span>
    </div>
  );
}
