import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db";
import { requireAuth } from "../middleware/auth";

export const usersRouter = Router();
usersRouter.use(requireAuth);

const addrSchema = z.object({
  fullName: z.string().min(2),
  phone: z.string().min(6),
  cityId: z.string(),
  area: z.string().min(1),
  street: z.string().min(1),
  landmark: z.string().optional(),
  isDefault: z.boolean().optional(),
});

usersRouter.get("/addresses", async (req, res, next) => {
  try {
    const items = await prisma.address.findMany({ where: { userId: req.user!.sub }, include: { city: true } });
    res.json({ items });
  } catch (e) { next(e); }
});

usersRouter.post("/addresses", async (req, res, next) => {
  try {
    const data = addrSchema.parse(req.body);
    const address = await prisma.address.create({ data: { ...data, userId: req.user!.sub } });
    const user = await prisma.user.findUnique({
      where: { id: req.user!.sub },
      include: { addresses: { include: { city: true } } },
    });
    res.json({ address, user });
  } catch (e) { next(e); }
});

usersRouter.delete("/addresses/:id", async (req, res, next) => {
  try {
    await prisma.address.deleteMany({ where: { id: req.params.id, userId: req.user!.sub } });
    res.json({ ok: true });
  } catch (e) { next(e); }
});
