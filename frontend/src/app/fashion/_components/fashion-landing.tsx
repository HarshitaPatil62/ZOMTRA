"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { Filter, Search, Sparkles, X } from "lucide-react";
import { useMemo, useState } from "react";
import { fashionCategories, fashionProducts } from "@/lib/data/fashion";
import { ProductCard } from "@/components/product-card";
import { cn } from "@/lib/utils";
import type { FashionAudience, FashionCategorySlug } from "@/lib/types";

const audiences: { id: FashionAudience | "all"; label: string }[] = [
  { id: "all", label: "Everyone" },
  { id: "men", label: "Men" },
  { id: "women", label: "Women" },
  { id: "kids", label: "Kids" },
];

const sortOptions = [
  { id: "trending", label: "Trending" },
  { id: "new", label: "New arrivals" },
  { id: "price-asc", label: "Price: Low → High" },
  { id: "price-desc", label: "Price: High → Low" },
  { id: "rating", label: "Top rated" },
];

export function FashionLanding() {
  const [aud, setAud] = useState<FashionAudience | "all">("all");
  const [cat, setCat] = useState<FashionCategorySlug | null>(null);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("trending");

  const list = useMemo(() => {
    let p = fashionProducts.slice();
    if (aud !== "all") p = p.filter((x) => x.audience === aud);
    if (cat) p = p.filter((x) => x.category === cat);
    if (q.trim()) {
      const t = q.toLowerCase();
      p = p.filter(
        (x) =>
          x.name.toLowerCase().includes(t) ||
          x.brand.toLowerCase().includes(t),
      );
    }
    switch (sort) {
      case "new":
        p.sort((a, b) => Number(!!b.newArrival) - Number(!!a.newArrival));
        break;
      case "price-asc":
        p.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        p.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        p.sort((a, b) => b.rating - a.rating);
        break;
      default:
        p.sort((a, b) => Number(!!b.trending) - Number(!!a.trending));
    }
    return p;
  }, [aud, cat, q, sort]);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-fashion/15 via-violet-500/10 to-fuchsia-500/10" />
        <div className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-30" />
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-2 md:py-16">
          <div>
            <span className="chip border-fashion/30 bg-fashion/10 text-fashion">
              <Sparkles className="h-3.5 w-3.5" /> 640+ brands
            </span>
            <h1 className="mt-4 font-display text-4xl font-black md:text-6xl">
              <span className="text-gradient-fashion">Fashion</span> for the way
              <br />
              you actually dress.
            </h1>
            <p className="mt-3 max-w-md text-muted">
              Streetwear, sneakers, watches, and accessories — curated drops
              every Monday. Free 30-day returns.
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <div className="glass-strong relative flex-1 rounded-2xl px-4">
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search Aether tee, Velocity Runner, Halo..."
                  className="h-12 w-full bg-transparent pl-7 text-sm outline-none placeholder:text-muted"
                />
                {q ? (
                  <button
                    onClick={() => setQ("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : null}
              </div>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="h-12 rounded-2xl border border-border bg-surface px-4 text-sm font-semibold"
              >
                {sortOptions.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {audiences.map((a) => (
                <button
                  key={a.id}
                  onClick={() => setAud(a.id)}
                  className={cn(
                    "chip transition",
                    aud === a.id
                      ? "border-fashion bg-fashion text-white"
                      : "hover:border-fashion hover:text-fashion",
                  )}
                >
                  {a.label}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative aspect-[5/4] overflow-hidden rounded-[2rem] border border-border"
          >
            <Image
              src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1600&q=80"
              alt="Fashion lookbook"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-xs font-bold uppercase tracking-widest text-white/70">
                Drop 24
              </span>
              <h3 className="mt-1 font-display text-2xl font-black md:text-3xl">
                Aether — Heavyweight Cotton, Engineered for Now
              </h3>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10">
        <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {fashionCategories.map((c) => {
            const active = cat === c.slug;
            return (
              <button
                key={c.slug}
                onClick={() => setCat(active ? null : c.slug)}
                className={cn(
                  "group relative flex-none overflow-hidden rounded-3xl border border-border transition",
                  active ? "ring-2 ring-fashion" : "",
                )}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${c.tint}`} />
                <Image
                  src={c.image}
                  alt={c.name}
                  width={140}
                  height={180}
                  className="h-44 w-32 object-cover mix-blend-overlay transition group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute inset-x-0 bottom-2 text-center text-xs font-bold text-white drop-shadow">
                  {c.name}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm">
            <Filter className="h-4 w-4" />
            <span className="font-bold">{list.length}</span>
            <span className="text-muted">products</span>
          </div>
          <Link
            href="/wishlist"
            className="text-sm font-semibold text-fashion hover:underline"
          >
            View wishlist →
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {list.map((p, i) => (
            <ProductCard key={p.id} p={p} index={i} />
          ))}
          {list.length === 0 ? (
            <div className="col-span-full rounded-3xl border border-dashed border-border p-12 text-center">
              <h3 className="font-display text-xl font-bold">
                Nothing matches that style
              </h3>
              <p className="mt-1 text-sm text-muted">
                Try a different audience, category, or clear your search.
              </p>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
