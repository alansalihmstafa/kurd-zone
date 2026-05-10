import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import { authRouter } from "./routes/auth";
import { productsRouter } from "./routes/products";
import { categoriesRouter } from "./routes/categories";
import { citiesRouter } from "./routes/cities";
import { cartRouter } from "./routes/cart";
import { ordersRouter } from "./routes/orders";
import { sellersRouter } from "./routes/sellers";
import { adminRouter } from "./routes/admin";
import { driverRouter } from "./routes/driver";
import { reviewsRouter } from "./routes/reviews";
import { wishlistRouter } from "./routes/wishlist";
import { usersRouter } from "./routes/users";
import { errorHandler } from "./middleware/error";

export const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",") ?? "*",
    credentials: true,
  })
);
app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));

app.get("/health", (_req, res) => res.json({ ok: true, service: "kurdzone-api" }));

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 50 });

app.use("/api/auth", authLimiter, authRouter);
app.use("/api/products", productsRouter);
app.use("/api/categories", categoriesRouter);
app.use("/api/cities", citiesRouter);
app.use("/api/cart", cartRouter);
app.use("/api/orders", ordersRouter);
app.use("/api/sellers", sellersRouter);
app.use("/api/admin", adminRouter);
app.use("/api/driver", driverRouter);
app.use("/api/reviews", reviewsRouter);
app.use("/api/wishlist", wishlistRouter);
app.use("/api/users", usersRouter);

app.use(errorHandler);
