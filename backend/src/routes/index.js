import { Router } from "express";
import { authRequired, requireRole } from "../middleware/auth.js";
import * as auth from "../controllers/auth.controller.js";
import * as restaurants from "../controllers/restaurant.controller.js";
import * as products from "../controllers/product.controller.js";
import * as orders from "../controllers/order.controller.js";
import { Coupon } from "../models/coupon.model.js";

const router = Router();

router.get("/health", (_req, res) => res.json({ ok: true, name: "zomtra-api" }));

// Auth
router.post("/auth/signup", auth.signup);
router.post("/auth/login", auth.login);
router.get("/auth/me", authRequired, auth.me);

// Public reads
router.get("/restaurants", restaurants.listRestaurants);
router.get("/restaurants/:slug", restaurants.getRestaurant);
router.get("/products", products.listProducts);
router.get("/products/:slug", products.getProduct);
router.get("/coupons", async (_req, res, next) => {
  try {
    const data = await Coupon.find({ isActive: true }).lean();
    res.json({ data });
  } catch (e) {
    next(e);
  }
});

// Authenticated
router.post("/orders", authRequired, orders.placeOrder);
router.get("/orders", authRequired, orders.listOrders);
router.get("/orders/:id", authRequired, orders.getOrder);

// Admin
router.post("/admin/restaurants", authRequired, requireRole("admin"), restaurants.createRestaurant);
router.patch("/admin/restaurants/:id", authRequired, requireRole("admin"), restaurants.updateRestaurant);
router.delete("/admin/restaurants/:id", authRequired, requireRole("admin"), restaurants.deleteRestaurant);

router.post("/admin/products", authRequired, requireRole("admin"), products.createProduct);
router.patch("/admin/products/:id", authRequired, requireRole("admin"), products.updateProduct);
router.delete("/admin/products/:id", authRequired, requireRole("admin"), products.deleteProduct);

router.patch(
  "/admin/orders/:id/status",
  authRequired,
  requireRole("admin"),
  orders.updateStatus,
);

export default router;
