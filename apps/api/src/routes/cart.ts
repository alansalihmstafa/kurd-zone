import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db";
import { requireAuth } from "../middleware/auth";
import { HttpError } from "../middleware/error";

export const cartRouter = Router();

async function ensureCart(userId: string) {
  return prisma.cart.upsert({
    where: { userId },
    update: {},
    create: { userId },
  });
}

cartRouter.get("/", requireAuth, async (req, res, next) => {
  try {
    const cart = await ensureCart(req.user!.sub);
    const full = await prisma.cart.findUnique({
      where: { id: cart.id },
      include: {
        items: {
          include: { product: { include: { seller: { select: { storeName: true } } } }, variant: true },
        },
      },
    });
    res.json({ cart: full });
  } catch (e) { next(e); }
});

const addSchema = z.object({
  productId: z.string(),
  variantId: z.string().optional(),
  quantity: z.coerce.number().min(1).max(50).default(1),
});

cartRouter.post("/items", requireAuth, async (req, res, next) => {
  try {
    const data = addSchema.parse(req.body);
    const cart = await ensureCart(req.user!.sub);
    const product = await prisma.product.findUnique({ where: { id: data.productId } });
    if (!product || !product.isActive) throw new HttpError(404, "Product not available");
    const item = await prisma.cartItem.upsert({
      where: { cartId_productId_variantId: { cartId: cart.id, productId: data.productId, variantId: data.variantId ?? null as any } },
      update: { quantity: { increment: data.quantity } },
      create: { cartId: cart.id, productId: data.productId, variantId: data.variantId, quantity: data.quantity },
    });
    res.json({ item });
  } catch (e) { next(e); }
});

cartRouter.patch("/items/:id", requireAuth, async (req, res, next) => {
  try {
    const { quantity } = z.object({ quantity: z.coerce.number().min(1).max(50) }).parse(req.body);
    const item = await prisma.cartItem.update({ where: { id: req.params.id }, data: { quantity } });
    res.json({ item });
  } catch (e) { next(e); }
});

cartRouter.delete("/items/:id", requireAuth, async (req, res, next) => {
  try {
    await prisma.cartItem.delete({ where: { id: req.params.id } });
    res.json({ ok: true });
  } catch (e) { next(e); }
});
