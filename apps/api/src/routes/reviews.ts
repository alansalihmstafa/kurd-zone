import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db";
import { requireAuth } from "../middleware/auth";

export const reviewsRouter = Router();

reviewsRouter.get("/product/:productId", async (req, res, next) => {
  try {
    const items = await prisma.review.findMany({
      where: { productId: req.params.productId },
      include: { user: { select: { name: true, avatarUrl: true } } },
      orderBy: { createdAt: "desc" },
    });
    res.json({ items });
  } catch (e) { next(e); }
});

const schema = z.object({
  productId: z.string(),
  rating: z.number().min(1).max(5),
  title: z.string().max(120).optional(),
  body: z.string().min(3).max(2000),
  images: z.array(z.string().url()).default([]),
});

reviewsRouter.post("/", requireAuth, async (req, res, next) => {
  try {
    const data = schema.parse(req.body);
    const purchased = await prisma.orderItem.findFirst({
      where: { productId: data.productId, order: { userId: req.user!.sub, status: "DELIVERED" } },
    });
    const review = await prisma.review.upsert({
      where: { productId_userId: { productId: data.productId, userId: req.user!.sub } },
      update: { rating: data.rating, title: data.title, body: data.body, images: data.images },
      create: {
        productId: data.productId,
        userId: req.user!.sub,
        rating: data.rating,
        title: data.title,
        body: data.body,
        images: data.images,
        verifiedPurchase: !!purchased,
      },
    });
    // recompute product rating
    const agg = await prisma.review.aggregate({
      _avg: { rating: true }, _count: { _all: true },
      where: { productId: data.productId },
    });
    await prisma.product.update({
      where: { id: data.productId },
      data: { rating: agg._avg.rating ?? 0, reviewCount: agg._count._all },
    });
    res.json({ review });
  } catch (e) { next(e); }
});
