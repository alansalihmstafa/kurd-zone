import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db";
import { requireAuth } from "../middleware/auth";
import { HttpError } from "../middleware/error";

export const ordersRouter = Router();

const createSchema = z.object({
  shippingAddressId: z.string(),
  paymentMethod: z.enum(["COD", "STRIPE", "FASTPAY", "FIB", "ZAIN_CASH", "PAYPAL"]),
  couponCode: z.string().optional(),
  notes: z.string().max(500).optional(),
});

ordersRouter.post("/", requireAuth, async (req, res, next) => {
  try {
    const data = createSchema.parse(req.body);
    const userId = req.user!.sub;
    const cart = await prisma.cart.findUnique({
      where: { userId },
      include: { items: { include: { product: true, variant: true } } },
    });
    if (!cart || cart.items.length === 0) throw new HttpError(400, "Cart is empty");

    const address = await prisma.address.findFirst({ where: { id: data.shippingAddressId, userId } });
    if (!address) throw new HttpError(400, "Invalid address");

    let subtotal = 0;
    for (const it of cart.items) {
      const unit = Number(it.variant?.price ?? it.product.basePrice);
      subtotal += unit * it.quantity;
    }
    const shippingFee = subtotal > 100000 ? 0 : 5000; // free above 100k IQD, else 5k
    const tax = 0;
    let discount = 0;
    let couponId: string | undefined;
    if (data.couponCode) {
      const coupon = await prisma.coupon.findUnique({ where: { code: data.couponCode } });
      if (coupon && coupon.active && (!coupon.expiresAt || coupon.expiresAt > new Date())) {
        couponId = coupon.id;
        if (coupon.percentOff) discount = (subtotal * coupon.percentOff) / 100;
        else if (coupon.amountOff) discount = Number(coupon.amountOff);
      }
    }
    const total = Math.max(0, subtotal + shippingFee + tax - discount);

    const number = `KZ-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

    const order = await prisma.$transaction(async (tx) => {
      const created = await tx.order.create({
        data: {
          number,
          userId,
          status: "PENDING",
          subtotal,
          shippingFee,
          tax,
          discount,
          total,
          paymentMethod: data.paymentMethod,
          shippingAddressId: address.id,
          couponId,
          notes: data.notes,
          items: {
            create: cart.items.map((it) => ({
              productId: it.productId,
              variantId: it.variantId ?? undefined,
              titleSnapshot: it.product.title,
              imageSnapshot: it.product.images[0] ?? null,
              unitPrice: Number(it.variant?.price ?? it.product.basePrice),
              quantity: it.quantity,
              sellerId: it.product.sellerId,
            })),
          },
          payment: {
            create: {
              method: data.paymentMethod,
              status: data.paymentMethod === "COD" ? "PENDING_ON_DELIVERY" : "PENDING",
              amount: total,
            },
          },
          shipment: { create: { status: "PREPARING" } },
          statusEvents: { create: { status: "PENDING", note: "Order placed" } },
        },
        include: { items: true, payment: true, shipment: true },
      });
      await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
      return created;
    });

    res.status(201).json({ order });
  } catch (e) { next(e); }
});

ordersRouter.get("/", requireAuth, async (req, res, next) => {
  try {
    const orders = await prisma.order.findMany({
      where: { userId: req.user!.sub },
      orderBy: { createdAt: "desc" },
      include: { items: true, payment: true, shipment: true },
    });
    res.json({ items: orders });
  } catch (e) { next(e); }
});

ordersRouter.get("/:id", requireAuth, async (req, res, next) => {
  try {
    const order = await prisma.order.findFirst({
      where: { id: req.params.id, userId: req.user!.sub },
      include: {
        items: true,
        payment: true,
        shipment: { include: { trackingPings: { orderBy: { createdAt: "desc" }, take: 50 } } },
        statusEvents: { orderBy: { createdAt: "asc" } },
        shippingAddress: { include: { city: true } },
      },
    });
    if (!order) throw new HttpError(404, "Not found");
    res.json({ order });
  } catch (e) { next(e); }
});
