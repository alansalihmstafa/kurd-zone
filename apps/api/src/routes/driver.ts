import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db";
import { requireAuth, requireRole } from "../middleware/auth";

export const driverRouter = Router();
driverRouter.use(requireAuth, requireRole("DRIVER", "ADMIN"));

driverRouter.get("/available", async (_req, res, next) => {
  try {
    const items = await prisma.shipment.findMany({
      where: { driverId: null, status: "PREPARING" },
      include: { order: { include: { shippingAddress: { include: { city: true } } } } },
      take: 50,
    });
    res.json({ items });
  } catch (e) { next(e); }
});

driverRouter.post("/shipments/:id/accept", async (req, res, next) => {
  try {
    const driver = await prisma.driverProfile.findUnique({ where: { userId: req.user!.sub } });
    if (!driver) return res.status(403).json({ error: "Driver profile required" });
    const shipment = await prisma.shipment.update({
      where: { id: req.params.id },
      data: { driverId: driver.id, status: "PICKED_UP", pickupAt: new Date() },
    });
    await prisma.orderStatusEvent.create({ data: { orderId: shipment.orderId, status: "PICKED_UP" } });
    await prisma.order.update({ where: { id: shipment.orderId }, data: { status: "PICKED_UP" } });
    res.json({ shipment });
  } catch (e) { next(e); }
});

const statusSchema = z.object({
  status: z.enum(["ON_THE_WAY", "DELIVERED"]),
  cashCollected: z.boolean().optional(),
});

driverRouter.post("/shipments/:id/status", async (req, res, next) => {
  try {
    const data = statusSchema.parse(req.body);
    const shipment = await prisma.shipment.update({
      where: { id: req.params.id },
      data: {
        status: data.status,
        deliveredAt: data.status === "DELIVERED" ? new Date() : undefined,
        cashCollected: data.cashCollected ?? undefined,
      },
    });
    await prisma.orderStatusEvent.create({ data: { orderId: shipment.orderId, status: data.status } });
    await prisma.order.update({ where: { id: shipment.orderId }, data: { status: data.status } });
    if (data.status === "DELIVERED" && data.cashCollected) {
      await prisma.payment.update({ where: { orderId: shipment.orderId }, data: { status: "PAID", paidAt: new Date() } });
    }
    res.json({ shipment });
  } catch (e) { next(e); }
});

driverRouter.post("/shipments/:id/ping", async (req, res, next) => {
  try {
    const { lat, lng } = z.object({ lat: z.number(), lng: z.number() }).parse(req.body);
    const ping = await prisma.trackingPing.create({ data: { shipmentId: req.params.id, lat, lng } });
    res.json({ ping });
  } catch (e) { next(e); }
});
