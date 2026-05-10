import { Router } from "express";
import { prisma } from "../db";

export const categoriesRouter = Router();

categoriesRouter.get("/", async (_req, res, next) => {
  try {
    const cats = await prisma.category.findMany({ orderBy: { nameEn: "asc" } });
    res.json({ items: cats });
  } catch (e) { next(e); }
});
