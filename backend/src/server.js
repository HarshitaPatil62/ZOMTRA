import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { connectDB } from "./config/db.js";
import router from "./routes/index.js";
import { errorHandler, notFound } from "./middleware/error.js";

const app = express();
const PORT = Number(process.env.PORT || 4000);

app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",") ?? "*",
    credentials: true,
  }),
);
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));
app.use(rateLimit({ windowMs: 60_000, max: 200 }));

app.use("/api/v1", router);
app.use(notFound);
app.use(errorHandler);

connectDB()
  .catch((err) => console.error("[db] connection failed:", err.message))
  .finally(() => {
    app.listen(PORT, () =>
      console.log(`[zomtra-api] listening on http://localhost:${PORT}`),
    );
  });
