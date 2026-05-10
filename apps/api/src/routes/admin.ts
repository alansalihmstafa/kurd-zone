import { Router } from "express";
import { prisma } from "../db";
import { requireAuth, requireRole } from "../middleware/auth";

export const adminRouter = Router();
adminRouter.use(requireAuth, requireRole("ADMIN"));

adminRouter.get("/stats", async (_req, res, next) => {
  try {
    const [users, sellers, products, orders, revenueAgg] = await Promise.all([
      prisma.user.count(),
      prisma.sellerProfile.count(),
      prisma.product.count(),
      prisma.order.count(),
      prisma.order.aggregate({ _sum: { total: true }, where: { status: "DELIVERED" } }),
    ]);
    res.json({ users, sellers, products, orders, revenue: revenueAgg._sum.total ?? 0 });
  } catch (e) { next(e); }
});

adminRouter.get("/users", async (_req, res, next) => {
  try {
    const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
    res.json({ items: users });
  } catch (e) { next(e); }
});

adminRouter.get("/sellers", async (_req, res, next) => {
  try {
    const items = await prisma.sellerProfile.findMany({
      include: { user: { select: { name: true, email: true } } },
      orderBy: { createdAt: "desc" },
    });
    res.json({ items });
  } catch (e) { next(e); }
});

adminRouter.post("/sellers/:id/approve", async (req, res, next) => {
  try {
    const seller = await prisma.sellerProfile.update({
      where: { id: req.params.id },
      data: { status: "APPROVED", verified: true },
    });
    res.json({ seller });
  } catch (e) { next(e); }
});
