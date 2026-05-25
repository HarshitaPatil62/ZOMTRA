import { Restaurant } from "../models/restaurant.model.js";
import { Dish } from "../models/dish.model.js";

export async function listRestaurants(req, res, next) {
  try {
    const { q, city, sort } = req.query;
    const filter = { isActive: true };
    if (city) filter.city = city;
    if (q) {
      const rx = new RegExp(q, "i");
      filter.$or = [{ name: rx }, { cuisines: rx }, { area: rx }];
    }
    let cursor = Restaurant.find(filter);
    if (sort === "rating") cursor = cursor.sort({ rating: -1 });
    if (sort === "delivery") cursor = cursor.sort({ deliveryMinutes: 1 });
    const data = await cursor.limit(50).lean();
    res.json({ data, total: data.length });
  } catch (e) {
    next(e);
  }
}

export async function getRestaurant(req, res, next) {
  try {
    const r = await Restaurant.findOne({ slug: req.params.slug }).lean();
    if (!r) return res.status(404).json({ error: "Not found" });
    const menu = await Dish.find({ restaurant: r._id }).lean();
    res.json({ ...r, menu });
  } catch (e) {
    next(e);
  }
}

export async function createRestaurant(req, res, next) {
  try {
    const r = await Restaurant.create(req.body);
    res.status(201).json(r);
  } catch (e) {
    next(e);
  }
}

export async function updateRestaurant(req, res, next) {
  try {
    const r = await Restaurant.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!r) return res.status(404).json({ error: "Not found" });
    res.json(r);
  } catch (e) {
    next(e);
  }
}

export async function deleteRestaurant(req, res, next) {
  try {
    const r = await Restaurant.findByIdAndDelete(req.params.id);
    if (!r) return res.status(404).json({ error: "Not found" });
    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
}
