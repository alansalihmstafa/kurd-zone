import { Router } from "express";
import { prisma } from "../db";
import { requireAuth, requireRole } from "../middleware/auth";

export const sellersRouter = Router();

sellersRouter.get("/me", requireAuth, requireRole("SELLER", "ADMIN"), async (req, res, next) => {
  try {
    const seller = await prisma.sellerProfile.findUnique({
      where: { userId: req.user!.sub },
      include: { products: { orderBy: { createdAt: "desc" } } },
    });
    res.json({ seller });
  } catch (e) { next(e); }
});

sellersRouter.get("/:slug", async (req, res, next) => {
  try {
    const seller = await prisma.sellerProfile.findUnique({
      where: { storeSlug: req.params.slug },
      include: {
        user: { select: { name: true, avatarUrl: true } },
        products: { where: { isActive: true }, take: 24 },
      },
    });
    res.json({ seller });
  } catch (e) { next(e); }
});

sellersRouter.get("/me/orders", requireAuth, requireRole("SELLER", "ADMIN"), async (req, res, next) => {
  try {
    const seller = await prisma.sellerProfile.findUnique({ where: { userId: req.user!.sub } });
    if (!seller) return res.json({ items: [] });
    const items = await prisma.orderItem.findMany({
      where: { sellerId: seller.id },
      include: { order: { include: { user: { select: { name: true } }, shipment: true } } },
      orderBy: { id: "desc" },
      take: 100,
    });
    res.json({ items });
  } catch (e) { next(e); }
});
