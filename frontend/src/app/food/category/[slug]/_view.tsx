"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Star } from "lucide-react";
import type { Dish, FoodCategory, Restaurant } from "@/lib/types";
import { RestaurantCard } from "@/components/restaurant-card";
import { formatPrice } from "@/lib/utils";

export function CategoryView({
  category: cat,
  dishes,
  restaurants,
}: {
  category: FoodCategory;
  dishes: Dish[];
  restaurants: Restaurant[];
}) {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${cat.tint}`} />
        <div className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-30" />
        <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
          <span className="chip border-foreground/20 bg-foreground/10 text-foreground">
            <span>{cat.emoji}</span> Food · {cat.name}
          </span>
          <h1 className="mt-3 font-display text-5xl font-black md:text-6xl">
            {cat.name}
          </h1>
          <p className="mt-2 max-w-xl text-muted">
            The best {cat.name.toLowerCase()} in your city — picked by the
            ZOMTRA team.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="font-display text-2xl font-bold">Top picks</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dishes.map((d, i) => (
            <motion.div
              key={d.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 6) * 0.05 }}
            >
              <Link
                href={`/food/restaurant/${
                  restaurants.find((r) => r.id === d.restaurantId)?.slug ?? ""
                }`}
                className="group flex gap-4 rounded-3xl border border-border bg-surface p-3 transition hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]"
              >
                <div className="relative h-24 w-24 flex-none overflow-hidden rounded-2xl">
                  <Image
                    src={d.image}
                    alt={d.name}
                    fill
                    sizes="96px"
                    className="object-cover transition group-hover:scale-110"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold">{d.name}</h3>
                  <p className="line-clamp-2 text-xs text-muted">
                    {d.description}
                  </p>
                  <div className="mt-2 flex items-center gap-3 text-xs">
                    <span className="font-bold">{formatPrice(d.price)}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 font-semibold text-success">
                      <Star className="h-3 w-3 fill-current" />{" "}
                      {d.rating.toFixed(1)}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="font-display text-2xl font-bold">
          Restaurants serving {cat.name.toLowerCase()}
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((r, i) => (
            <RestaurantCard key={r.id} r={r} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
