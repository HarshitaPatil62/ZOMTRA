"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  Filter,
  Flame,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { foodCategories, restaurants } from "@/lib/data/food";
import { RestaurantCard } from "@/components/restaurant-card";
import { cn } from "@/lib/utils";

const filters = [
  { id: "fast", label: "Fast Delivery", test: (r: (typeof restaurants)[number]) => r.deliveryMinutes <= 28 },
  { id: "rated", label: "Rated 4.5+", test: (r: (typeof restaurants)[number]) => r.rating >= 4.5 },
  { id: "offer", label: "Has Offer", test: (r: (typeof restaurants)[number]) => !!r.offer },
  { id: "veg", label: "Pure Veg", test: (r: (typeof restaurants)[number]) => !!r.pureVeg },
];

const sorts = [
  { id: "relevance", label: "Relevance" },
  { id: "rating", label: "Rating" },
  { id: "delivery", label: "Delivery time" },
  { id: "cost-asc", label: "Cost: Low → High" },
  { id: "cost-desc", label: "Cost: High → Low" },
];

export function FoodLanding() {
  const [q, setQ] = useState("");
  const [activeCat, setActiveCat] = useState<string | null>(null);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [sort, setSort] = useState("relevance");

  const list = useMemo(() => {
    let r = restaurants.slice();
    if (q.trim()) {
      const t = q.toLowerCase();
      r = r.filter(
        (x) =>
          x.name.toLowerCase().includes(t) ||
          x.cuisines.some((c) => c.toLowerCase().includes(t)) ||
          x.area.toLowerCase().includes(t),
      );
    }
    if (activeCat) {
      r = r.filter((x) =>
        x.cuisines.some((c) =>
          c.toLowerCase().replace(/\s/g, "-").includes(activeCat),
        ),
      );
    }
    activeFilters.forEach((f) => {
      const filter = filters.find((x) => x.id === f);
      if (filter) r = r.filter(filter.test);
    });
    switch (sort) {
      case "rating":
        r.sort((a, b) => b.rating - a.rating);
        break;
      case "delivery":
        r.sort((a, b) => a.deliveryMinutes - b.deliveryMinutes);
        break;
      case "cost-asc":
        r.sort((a, b) => a.costForTwo - b.costForTwo);
        break;
      case "cost-desc":
        r.sort((a, b) => b.costForTwo - a.costForTwo);
        break;
    }
    return r;
  }, [q, activeCat, activeFilters, sort]);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-food/15 via-brand/10 to-amber-500/10" />
        <div className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-30" />
        <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
          <span className="chip border-food/30 bg-food/10 text-food">
            <Flame className="h-3.5 w-3.5" /> 12,400+ restaurants live now
          </span>
          <h1 className="mt-4 font-display text-4xl font-black md:text-6xl">
            <span className="text-gradient-food">Order food</span> from the best
            of your city
          </h1>
          <p className="mt-3 max-w-xl text-muted">
            Pizza, biryani, sushi, ramen — picked up by 50,000 partner riders
            and at your door in under 30 minutes.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="glass-strong relative flex-1 rounded-2xl px-4">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search for biryani, pizza, neon pizza..."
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
              {sorts.map((s) => (
                <option key={s.id} value={s.id}>
                  Sort: {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold">Browse categories</h2>
          <Link href="#all" className="text-sm font-semibold text-brand hover:underline">
            See all →
          </Link>
        </div>
        <div className="-mx-4 mt-4 flex gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {foodCategories.map((c) => {
            const active = activeCat === c.slug;
            return (
              <motion.button
                key={c.slug}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveCat(active ? null : c.slug)}
                className={cn(
                  "group relative flex-none overflow-hidden rounded-3xl border border-border transition",
                  active ? "ring-2 ring-brand" : "",
                )}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${c.tint}`} />
                <Image
                  src={c.image}
                  alt={c.name}
                  width={140}
                  height={140}
                  className="h-32 w-32 object-cover mix-blend-overlay transition group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute inset-x-0 bottom-2 text-center text-xs font-bold text-white drop-shadow">
                  <span className="mr-1">{c.emoji}</span> {c.name}
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      <section id="all" className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 text-sm font-bold">
            <SlidersHorizontal className="h-4 w-4" /> Quick filters
          </span>
          {filters.map((f) => {
            const active = activeFilters.includes(f.id);
            return (
              <button
                key={f.id}
                onClick={() =>
                  setActiveFilters((prev) =>
                    prev.includes(f.id)
                      ? prev.filter((x) => x !== f.id)
                      : [...prev, f.id],
                  )
                }
                className={cn(
                  "chip transition",
                  active
                    ? "border-brand bg-brand text-white"
                    : "hover:border-brand hover:text-brand",
                )}
              >
                <Filter className="h-3 w-3" />
                {f.label}
              </button>
            );
          })}
          {activeFilters.length || activeCat ? (
            <button
              onClick={() => {
                setActiveFilters([]);
                setActiveCat(null);
              }}
              className="text-xs font-semibold text-muted hover:text-foreground"
            >
              Clear all
            </button>
          ) : null}
          <span className="ml-auto text-sm text-muted">
            {list.length} restaurants
          </span>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((r, i) => (
            <RestaurantCard key={r.id} r={r} index={i} />
          ))}
          {list.length === 0 ? (
            <div className="col-span-full rounded-3xl border border-dashed border-border p-12 text-center">
              <Star className="mx-auto h-8 w-8 text-muted" />
              <h3 className="mt-3 font-display text-xl font-bold">
                No restaurants match
              </h3>
              <p className="mt-1 text-sm text-muted">
                Try clearing filters or searching for a different cuisine.
              </p>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
