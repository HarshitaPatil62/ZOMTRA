import type { FashionCategory, FashionProduct } from "@/lib/types";

export const fashionCategories: FashionCategory[] = [
  {
    slug: "t-shirts",
    name: "T-Shirts",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    tint: "from-fuchsia-500/30 to-rose-500/20",
  },
  {
    slug: "hoodies",
    name: "Hoodies",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80",
    tint: "from-violet-500/30 to-indigo-500/20",
  },
  {
    slug: "shoes",
    name: "Shoes",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    tint: "from-sky-500/30 to-cyan-500/20",
  },
  {
    slug: "jackets",
    name: "Jackets",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80",
    tint: "from-emerald-500/30 to-teal-500/20",
  },
  {
    slug: "watches",
    name: "Watches",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    tint: "from-amber-500/30 to-orange-500/20",
  },
  {
    slug: "accessories",
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?auto=format&fit=crop&w=900&q=80",
    tint: "from-pink-500/30 to-rose-500/20",
  },
];

export const fashionProducts: FashionProduct[] = [
  {
    id: "f1",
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
    colors: [
      { name: "Onyx", hex: "#1a1a1a" },
      { name: "Sand", hex: "#d8c8a8" },
      { name: "Plum", hex: "#5b2a86" },
    ],
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80",
    ],
    trending: true,
    description:
      "Heavyweight 240 GSM cotton, drop shoulders and a relaxed silhouette engineered for everyday street ease.",
    tags: ["Streetwear", "Cotton"],
  },
  {
    id: "f2",
    slug: "nimbus-fleece-hoodie",
    name: "Nimbus Fleece Hoodie",
    brand: "Storm Atlas",
    audience: "men",
    category: "hoodies",
    price: 2499,
    oldPrice: 3299,
    rating: 4.7,
    ratingCount: 980,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Storm", hex: "#3a3f4b" },
      { name: "Ivory", hex: "#f1ece1" },
    ],
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1614495039944-3a3aae73c7df?auto=format&fit=crop&w=1200&q=80",
    ],
    newArrival: true,
    description:
      "Cloud-soft brushed fleece with a kangaroo pocket and a tonal embroidered logo on the chest.",
  },
  {
    id: "f3",
    slug: "velocity-runner-x1",
    name: "Velocity Runner X1",
    brand: "Stride Lab",
    audience: "men",
    category: "shoes",
    price: 4999,
    oldPrice: 6999,
    rating: 4.5,
    ratingCount: 2231,
    sizes: ["7", "8", "9", "10", "11"],
    colors: [
      { name: "Volt", hex: "#c5ff00" },
      { name: "Carbon", hex: "#101418" },
    ],
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=1200&q=80",
    ],
    trending: true,
    description:
      "Responsive PEBA midsole, breathable engineered mesh upper. Built for tempo runs and long city chases.",
  },
  {
    id: "f4",
    slug: "halo-puffer-jacket",
    name: "Halo Puffer Jacket",
    brand: "Polar Wave",
    audience: "women",
    category: "jackets",
    price: 5499,
    rating: 4.8,
    ratingCount: 612,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Midnight", hex: "#0c0f1a" },
      { name: "Ember", hex: "#ff6a3d" },
    ],
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=80",
    ],
    newArrival: true,
    description:
      "Lightweight recycled down, water-repellent shell, and a matte ripstop finish. Warm without the bulk.",
  },
  {
    id: "f5",
    slug: "orbit-chrono-watch",
    name: "Orbit Chrono Watch",
    brand: "Vector Time",
    audience: "men",
    category: "watches",
    price: 8999,
    oldPrice: 12999,
    rating: 4.6,
    ratingCount: 410,
    sizes: ["One Size"],
    colors: [
      { name: "Steel", hex: "#9aa0a6" },
      { name: "Black", hex: "#0c0c10" },
    ],
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1200&q=80",
    ],
    trending: true,
    description:
      "Sapphire crystal, 50m water resistance, automatic chronograph. Dress it up or pair it with denim.",
  },
  {
    id: "f6",
    slug: "atlas-belt-bag",
    name: "Atlas Belt Bag",
    brand: "Field & Frame",
    audience: "women",
    category: "accessories",
    price: 1799,
    rating: 4.4,
    ratingCount: 318,
    sizes: ["One Size"],
    colors: [
      { name: "Olive", hex: "#5b6b3b" },
      { name: "Cream", hex: "#efe6d4" },
    ],
    images: [
      "https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Modular belt bag in recycled nylon. Hidden RFID pocket and a magnetic quick-access flap.",
  },
  {
    id: "f7",
    slug: "kids-rainbow-tee",
    name: "Rainbow Splash Tee",
    brand: "Tiny Comet",
    audience: "kids",
    category: "t-shirts",
    price: 699,
    oldPrice: 999,
    rating: 4.5,
    ratingCount: 220,
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    colors: [
      { name: "Rainbow", hex: "#ff5ec4" },
      { name: "Sky", hex: "#7dd3fc" },
    ],
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Soft cotton, water-based prints, and a relaxed cut perfect for playgrounds and parties.",
  },
  {
    id: "f8",
    slug: "ember-bomber-jacket",
    name: "Ember Bomber Jacket",
    brand: "ZOMTRA Originals",
    audience: "men",
    category: "jackets",
    price: 3999,
    oldPrice: 5499,
    rating: 4.6,
    ratingCount: 540,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Ink", hex: "#0a0a18" },
      { name: "Crimson", hex: "#9b1c1c" },
    ],
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Satin shell with rib-knit collar and cuffs. Slim cut, ready for transitional weather.",
  },
  {
    id: "f9",
    slug: "lumen-women-sneaker",
    name: "Lumen Sneaker",
    brand: "Stride Lab",
    audience: "women",
    category: "shoes",
    price: 3299,
    oldPrice: 4499,
    rating: 4.4,
    ratingCount: 712,
    sizes: ["5", "6", "7", "8", "9"],
    colors: [
      { name: "Cloud", hex: "#f5f5f7" },
      { name: "Blush", hex: "#f7c8d4" },
    ],
    images: [
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=1200&q=80",
    ],
    trending: true,
    description: "Knit upper, foam midsole, and a clean modern silhouette.",
  },
  {
    id: "f10",
    slug: "polar-sherpa-hoodie",
    name: "Polar Sherpa Hoodie",
    brand: "Storm Atlas",
    audience: "women",
    category: "hoodies",
    price: 2899,
    rating: 4.7,
    ratingCount: 405,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Cream", hex: "#efe6d4" },
      { name: "Sage", hex: "#a3b18a" },
    ],
    images: [
      "https://images.unsplash.com/photo-1614495039944-3a3aae73c7df?auto=format&fit=crop&w=1200&q=80",
    ],
    newArrival: true,
    description: "Reversible sherpa hoodie with side pockets and a relaxed fit.",
  },
  {
    id: "f11",
    slug: "nova-aviator-shades",
    name: "Nova Aviator Shades",
    brand: "Vector Time",
    audience: "men",
    category: "accessories",
    price: 2199,
    rating: 4.5,
    ratingCount: 280,
    sizes: ["One Size"],
    colors: [
      { name: "Gold", hex: "#d4af37" },
      { name: "Gunmetal", hex: "#52555a" },
    ],
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1200&q=80",
    ],
    description: "Polarised lenses with anti-glare coating in a classic aviator frame.",
  },
  {
    id: "f12",
    slug: "halo-minimal-watch",
    name: "Halo Minimal Watch",
    brand: "Vector Time",
    audience: "women",
    category: "watches",
    price: 5499,
    oldPrice: 7299,
    rating: 4.6,
    ratingCount: 198,
    sizes: ["One Size"],
    colors: [
      { name: "Rose Gold", hex: "#e8b4b8" },
      { name: "Silver", hex: "#c0c0c0" },
    ],
    images: [
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1200&q=80",
    ],
    description: "Mesh strap, sapphire crystal dial, and a 38mm minimal case.",
  },
];
