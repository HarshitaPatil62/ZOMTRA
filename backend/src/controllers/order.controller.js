import { Order } from "../models/order.model.js";

export async function placeOrder(req, res, next) {
  try {
    const types = new Set((req.body.items || []).map((i) => i.type));
    const type = types.size > 1 ? "mixed" : [...types][0] || "food";
    const order = await Order.create({
      ...req.body,
      type,
      user: req.user?.sub,
      eta: new Date(Date.now() + 28 * 60_000),
    });
    res.status(201).json(order);
  } catch (e) {
    next(e);
  }
}

export async function listOrders(req, res, next) {
  try {
    const filter = req.user?.role === "admin" ? {} : { user: req.user?.sub };
    const data = await Order.find(filter).sort({ createdAt: -1 }).limit(50).lean();
    res.json({ data });
  } catch (e) {
    next(e);
  }
}

export async function getOrder(req, res, next) {
  try {
    const o = await Order.findById(req.params.id).lean();
    if (!o) return res.status(404).json({ error: "Not found" });
    res.json(o);
  } catch (e) {
    next(e);
  }
}

export async function updateStatus(req, res, next) {
  try {
    const o = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true },
    );
    if (!o) return res.status(404).json({ error: "Not found" });
    res.json(o);
  } catch (e) {
    next(e);
  }
}
