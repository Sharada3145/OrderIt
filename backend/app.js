import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import morgan from "morgan";

import userRoutes from "./routes/userRoutes.js";
import restaurantRoutes from "./routes/restaurantRoutes.js";
import menuRoutes from "./routes/menuRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import errorMiddleware from "./middleware/error.js";

const app = express();

const allowedOrigins = [
  process.env.FRONTEND_URL,
  "http://localhost:5173",
  "http://localhost:5174"
].filter(Boolean);

app.use(express.json({ limit: "10mb" }));
app.use(cookieParser());
app.use(
  cors({
    origin(origin, callback) {
      const isLocalhostDevOrigin =
        process.env.NODE_ENV !== "PRODUCTION" &&
        typeof origin === "string" &&
        /^http:\/\/localhost:\d+$/.test(origin);

      if (!origin || allowedOrigins.includes(origin) || isLocalhostDevOrigin) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true
  })
);

if (process.env.NODE_ENV !== "PRODUCTION") {
  app.use(morgan("dev"));
}

app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "OrderIt API is running" });
});

app.use("/api/v1/users", userRoutes);
app.use("/api/v1/restaurants", restaurantRoutes);
app.use("/api/v1/menus", menuRoutes);
app.use("/api/v1/cart", cartRoutes);
app.use("/api/v1/orders", orderRoutes);
app.use("/api/v1/payment", paymentRoutes);

app.use(errorMiddleware);

export default app;
