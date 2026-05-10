import { Router } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "../db";
import { signToken, requireAuth } from "../middleware/auth";
import { HttpError } from "../middleware/error";

export const authRouter = Router();

const registerSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email().optional(),
  phone: z.string().min(6).max(20).optional(),
  password: z.string().min(6).max(120),
  role: z.enum(["CUSTOMER", "SELLER"]).default("CUSTOMER"),
}).refine((d) => d.email || d.phone, { message: "Email or phone required" });

authRouter.post("/register", async (req, res, next) => {
  try {
    const data = registerSchema.parse(req.body);
    const exists = await prisma.user.findFirst({
      where: { OR: [data.email ? { email: data.email } : {}, data.phone ? { phone: data.phone } : {}].filter(Boolean) as any },
    });
    if (exists) throw new HttpError(409, "User already exists");
    const passwordHash = await bcrypt.hash(data.password, 12);
    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        passwordHash,
        role: data.role,
      },
    });
    if (data.role === "SELLER") {
      await prisma.sellerProfile.create({
        data: {
          userId: user.id,
          storeName: `${data.name}'s Store`,
          storeSlug: `${user.id.slice(0, 8)}-store`,
        },
      });
    }
    const token = signToken({ sub: user.id, role: user.role, email: user.email });
    res.json({ token, user: sanitize(user) });
  } catch (e) { next(e); }
});

const loginSchema = z.object({
  identifier: z.string().min(3), // email or phone
  password: z.string().min(1),
});

authRouter.post("/login", async (req, res, next) => {
  try {
    const { identifier, password } = loginSchema.parse(req.body);
    const user = await prisma.user.findFirst({
      where: { OR: [{ email: identifier }, { phone: identifier }] },
    });
    if (!user || !user.passwordHash) throw new HttpError(401, "Invalid credentials");
    if (user.isBanned) throw new HttpError(403, "Account suspended");
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw new HttpError(401, "Invalid credentials");
    const token = signToken({ sub: user.id, role: user.role, email: user.email });
    res.json({ token, user: sanitize(user) });
  } catch (e) { next(e); }
});

authRouter.get("/me", requireAuth, async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.sub },
      include: { sellerProfile: true, driverProfile: true, addresses: { include: { city: true } } },
    });
    if (!user) throw new HttpError(404, "Not found");
    res.json({ user: sanitize(user) });
  } catch (e) { next(e); }
});

function sanitize(u: any) {
  const { passwordHash, ...rest } = u;
  return rest;
}
