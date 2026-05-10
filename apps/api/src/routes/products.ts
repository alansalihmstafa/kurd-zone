import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db";
import { optionalAuth, requireAuth, requireRole } from "../middleware/auth";
import { HttpError } from "../middleware/error";

export const productsRouter = Router();

const listQuery = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  city: z.string().optional(),
  minPrice: z.coerce.number().optional(),
  maxPrice: z.coerce.number().optional(),
  rating: z.coerce.number().min(0).max(5).optional(),
  sort: z.enum(["newest", "price-asc", "price-desc", "rating", "popular"]).default("newest"),
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(60).default(24),
  featured: z.coerce.boolean().optional(),
});

productsRouter.get("/", async (req, res, next) => {
  try {
    const q = listQuery.parse(req.query);
    const where: any = { isActive: true };
    if (q.q) where.OR = [
      { title: { contains: q.q, mode: "insensitive" } },
      { description: { contains: q.q, mode: "insensitive" } },
      { brand: { contains: q.q, mode: "insensitive" } },
    ];
    if (q.category) where.category = { slug: q.category };
    if (q.minPrice || q.maxPrice) {
      where.basePrice = {};
      if (q.minPrice) where.basePrice.gte = q.minPrice;
      if (q.maxPrice) where.basePrice.lte = q.maxPrice;
    }
    if (q.rating) where.rating = { gte: q.rating };
    if (q.featured) where.featured = true;

    const orderBy =
      q.sort === "price-asc" ? { basePrice: "asc" as const } :
      q.sort === "price-desc" ? { basePrice: "desc" as const } :
      q.sort === "rating" ? { rating: "desc" as const } :
      q.sort === "popular" ? { soldCount: "desc" as const } :
      { createdAt: "desc" as const };

    const [items, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip: (q.page - 1) * q.limit,
        take: q.limit,
        include: { category: true, seller: { select: { storeName: true, storeSlug: true, verified: true } } },
      }),
      prisma.product.count({ where }),
    ]);
    res.json({ items, total, page: q.page, limit: q.limit, pages: Math.ceil(total / q.limit) });
  } catch (e) { next(e); }
});

productsRouter.get("/:slug", optionalAuth, async (req, res, next) => {
  try {
    const product = await prisma.product.findUnique({
      where: { slug: req.params.slug },
      include: {
        category: true,
        variants: true,
        seller: { include: { user: { select: { name: true, avatarUrl: true } } } },
        reviews: { include: { user: { select: { name: true, avatarUrl: true } } }, orderBy: { createdAt: "desc" }, take: 20 },
      },
    });
    if (!product) throw new HttpError(404, "Not found");
    if (req.user) {
      await prisma.recentlyViewed.upsert({
        where: { userId_productId: { userId: req.user.sub, productId: product.id } },
        update: { viewedAt: new Date() },
        create: { userId: req.user.sub, productId: product.id },
      });
    }
    res.json({ product });
  } catch (e) { next(e); }
});

const createSchema = z.object({
  title: z.string().min(3).max(200),
  description: z.string().min(10),
  brand: z.string().optional(),
  basePrice: z.coerce.number().positive(),
  compareAtPrice: z.coerce.number().positive().optional(),
  stock: z.coerce.number().min(0).default(0),
  images: z.array(z.string().url()).default([]),
  videos: z.array(z.string().url()).default([]),
  categorySlug: z.string(),
  condition: z.enum(["NEW", "USED", "REFURBISHED"]).default("NEW"),
});

productsRouter.post("/", requireAuth, requireRole("SELLER", "ADMIN"), async (req, res, next) => {
  try {
    const data = createSchema.parse(req.body);
    const seller = await prisma.sellerProfile.findUnique({ where: { userId: req.user!.sub } });
    if (!seller) throw new HttpError(403, "Seller profile required");
    const category = await prisma.category.findUnique({ where: { slug: data.categorySlug } });
    if (!category) throw new HttpError(400, "Invalid category");
    const slug = data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 60) + "-" + Math.random().toString(36).slice(2, 6);
    const product = await prisma.product.create({
      data: {
        slug,
        title: data.title,
        description: data.description,
        brand: data.brand,
        basePrice: data.basePrice,
        compareAtPrice: data.compareAtPrice,
        stock: data.stock,
        images: data.images,
        videos: data.videos,
        condition: data.condition,
        sellerId: seller.id,
        categoryId: category.id,
      },
    });
    res.status(201).json({ product });
  } catch (e) { next(e); }
});
