import { Router } from "express";
import { prisma } from "../db";

export const citiesRouter = Router();

citiesRouter.get("/", async (_req, res, next) => {
  try {
    const provinces = await prisma.province.findMany({
      include: { cities: { orderBy: { nameEn: "asc" } } },
      orderBy: { nameEn: "asc" },
    });
    res.json({ provinces });
  } catch (e) { next(e); }
});
