import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db";
import { requireAuth } from "../middleware/auth";

export const wishlistRouter = Router();
wishlistRouter.use(requireAuth);

wishlistRouter.get("/", async (req, res, next) => {
  try {
    const items = await prisma.wishlistItem.findMany({
      where: { userId: req.user!.sub },
      include: { product: true },
    });
    res.json({ items });
  } catch (e) { next(e); }
});

wishlistRouter.post("/", async (req, res, next) => {
  try {
    const { productId } = z.object({ productId: z.string() }).parse(req.body);
    const item = await prisma.wishlistItem.upsert({
      where: { userId_productId: { userId: req.user!.sub, productId } },
      update: {},
      create: { userId: req.user!.sub, productId },
    });
    res.json({ item });
  } catch (e) { next(e); }
});

wishlistRouter.delete("/:productId", async (req, res, next) => {
  try {
    await prisma.wishlistItem.deleteMany({ where: { userId: req.user!.sub, productId: req.params.productId } });
    res.json({ ok: true });
  } catch (e) { next(e); }
});
