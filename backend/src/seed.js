import "dotenv/config";
import { connectDB } from "./config/db.js";
import { Restaurant } from "./models/restaurant.model.js";
import { Dish } from "./models/dish.model.js";
import { Product } from "./models/product.model.js";
import { Coupon } from "./models/coupon.model.js";
import { User } from "./models/user.model.js";
import mongoose from "mongoose";

// Mirrors the data the frontend ships with so the API serves the same
// catalogue. In production you'd source these from an admin pipeline.
const restaurants = [
  {
    slug: "neon-pizza-co",
    name: "Neon Pizza Co.",
    cuisines: ["Italian", "Pizza", "Pasta"],
    rating: 4.6,
    ratingCount: 12480,
    deliveryMinutes: 28,
    costForTwo: 600,
    promoted: true,
    offer: "50% OFF up to ₹120",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
    city: "Mumbai",
    area: "Bandra West",
  },
  {
    slug: "burger-bunker",
    name: "Burger Bunker",
    cuisines: ["American", "Burgers", "Fries"],
    rating: 4.4,
    ratingCount: 8421,
    deliveryMinutes: 22,
    costForTwo: 450,
    offer: "Free delivery",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80",
    city: "Mumbai",
    area: "Lower Parel",
  },
];

const dishes = [
  {
    restaurantSlug: "neon-pizza-co",
    name: "Truffle Mushroom Pizza",
    description: "Wood-fired sourdough crust, black truffle, wild mushrooms & mozzarella.",
    price: 549,
    oldPrice: 699,
    rating: 4.7,
    ratingCount: 1820,
    category: "pizza",
    veg: true,
    bestseller: true,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80",
  },
];

const products = [
  {
    slug: "aether-oversized-tee",
    name: "Aether Oversized Tee",
    brand: "ZOMTRA Originals",
    audience: "men",
    category: "t-shirts",
    price: 1299,
    oldPrice: 1799,
    rating: 4.6,
    ratingCount: 1240,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Onyx", hex: "#1a1a1a" }],
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
    ],
    trending: true,
    description: "Heavyweight 240 GSM cotton, drop shoulders.",
  },
];

const coupons = [
  { code: "ZOMTRA50", title: "FLAT 50% OFF", description: "On first food order", surface: "food", discountType: "percent", discountValue: 50 },
  { code: "STYLE500", title: "₹500 OFF", description: "On fashion orders above ₹2499", surface: "fashion", discountType: "flat", discountValue: 500, minSubtotal: 2499 },
];

async function run() {
  await connectDB();
  if (mongoose.connection.readyState !== 1) {
    console.error("Connect to MongoDB first (set MONGODB_URI).");
    process.exit(1);
  }

  await Promise.all([
    Restaurant.deleteMany({}),
    Dish.deleteMany({}),
    Product.deleteMany({}),
    Coupon.deleteMany({}),
  ]);

  const restaurantDocs = await Restaurant.insertMany(restaurants);
  const slugMap = new Map(restaurantDocs.map((r) => [r.slug, r._id]));
  await Dish.insertMany(
    dishes.map((d) => ({ ...d, restaurant: slugMap.get(d.restaurantSlug) })),
  );
  await Product.insertMany(products);
  await Coupon.insertMany(coupons);

  // Seed an admin user if absent
  if (!(await User.findOne({ email: "admin@zomtra.example" }))) {
    const admin = new User({
      name: "Zomtra Admin",
      email: "admin@zomtra.example",
      role: "admin",
    });
    await admin.setPassword("admin1234");
    await admin.save();
  }

  console.log("Seed complete.");
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
