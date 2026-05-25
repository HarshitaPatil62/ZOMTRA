import { Product } from "../models/product.model.js";

export async function listProducts(req, res, next) {
  try {
    const { q, audience, category, sort } = req.query;
    const filter = {};
    if (audience) filter.audience = audience;
    if (category) filter.category = category;
    if (q) filter.$text = { $search: q };
    let cursor = Product.find(filter);
    if (sort === "price-asc") cursor = cursor.sort({ price: 1 });
    if (sort === "price-desc") cursor = cursor.sort({ price: -1 });
    if (sort === "rating") cursor = cursor.sort({ rating: -1 });
    if (sort === "new") cursor = cursor.sort({ createdAt: -1 });
    const data = await cursor.limit(60).lean();
    res.json({ data, total: data.length });
  } catch (e) {
    next(e);
  }
}

export async function getProduct(req, res, next) {
  try {
    const p = await Product.findOne({ slug: req.params.slug }).lean();
    if (!p) return res.status(404).json({ error: "Not found" });
    const related = await Product.find({
      _id: { $ne: p._id },
      $or: [{ category: p.category }, { brand: p.brand }],
    })
      .limit(4)
      .lean();
    res.json({ ...p, related });
  } catch (e) {
    next(e);
  }
}

export async function createProduct(req, res, next) {
  try {
    const p = await Product.create(req.body);
    res.status(201).json(p);
  } catch (e) {
    next(e);
  }
}

export async function updateProduct(req, res, next) {
  try {
    const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!p) return res.status(404).json({ error: "Not found" });
    res.json(p);
  } catch (e) {
    next(e);
  }
}

export async function deleteProduct(req, res, next) {
  try {
    const p = await Product.findByIdAndDelete(req.params.id);
    if (!p) return res.status(404).json({ error: "Not found" });
    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
}
