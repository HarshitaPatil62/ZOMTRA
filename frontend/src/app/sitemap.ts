import type { MetadataRoute } from "next";
import { restaurants } from "@/lib/data/food";
import { fashionProducts, fashionCategories } from "@/lib/data/fashion";
import { foodCategories } from "@/lib/data/food";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://zomtra.example";
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [
    "",
    "/food",
    "/fashion",
    "/cart",
    "/checkout",
    "/track",
    "/offers",
    "/contact",
    "/login",
    "/signup",
    "/wishlist",
  ].map((p) => ({ url: `${base}${p || "/"}`, lastModified: now }));

  for (const c of foodCategories) {
    entries.push({ url: `${base}/food/category/${c.slug}`, lastModified: now });
  }
  for (const r of restaurants) {
    entries.push({ url: `${base}/food/restaurant/${r.slug}`, lastModified: now });
  }
  for (const c of fashionCategories) {
    entries.push({ url: `${base}/fashion/category/${c.slug}`, lastModified: now });
  }
  for (const p of fashionProducts) {
    entries.push({ url: `${base}/fashion/product/${p.slug}`, lastModified: now });
  }
  for (const a of ["men", "women", "kids"]) {
    entries.push({ url: `${base}/fashion/${a}`, lastModified: now });
  }
  return entries;
}
