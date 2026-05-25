"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  Award,
  Clock,
  IndianRupee,
  Leaf,
  MapPin,
  Minus,
  Plus,
  Star,
  Tag,
} from "lucide-react";
import { useMemo, useState } from "react";
import type { Dish, Restaurant } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/components/cart-store";
import { useToast } from "@/components/ui/toast";

export function RestaurantDetail({
  restaurant: r,
  dishes,
}: {
  restaurant: Restaurant;
  dishes: Dish[];
}) {
  const [veg, setVeg] = useState<"all" | "veg" | "nonveg">("all");
  const filtered = useMemo(
    () =>
      dishes.filter((d) =>
        veg === "veg" ? d.veg : veg === "nonveg" ? !d.veg : true,
      ),
    [dishes, veg],
  );

  return (
    <>
      <section className="relative h-72 overflow-hidden md:h-96">
        <Image
          src={r.banner ?? r.image}
          alt={r.name}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
      </section>

      <section className="-mt-24 px-4">
        <div className="mx-auto max-w-5xl">
          <div className="glass-strong rounded-3xl p-6 md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="font-display text-3xl font-black md:text-4xl">
                  {r.name}
                </h1>
                <p className="mt-1 text-sm text-muted">
                  {r.cuisines.join(" · ")}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {r.area}, {r.city}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {r.deliveryMinutes} mins
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <IndianRupee className="h-3.5 w-3.5" />
                    {formatPrice(r.costForTwo)} for two
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-3 py-1.5 text-sm font-bold text-success">
                  <Star className="h-4 w-4 fill-current" /> {r.rating.toFixed(1)}
                </span>
                <span className="text-xs text-muted">
                  {r.ratingCount.toLocaleString()} ratings
                </span>
              </div>
            </div>

            {r.offer ? (
              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-dashed border-brand/40 bg-brand/5 p-3 text-brand">
                <Tag className="h-4 w-4" />
                <span className="text-sm font-bold">{r.offer}</span>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-brand" />
            <h2 className="font-display text-2xl font-bold">Recommended</h2>
          </div>
          <div className="flex gap-1 rounded-full border border-border bg-surface-muted p-1 text-xs font-bold">
            {(["all", "veg", "nonveg"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setVeg(v)}
                className={`rounded-full px-3 py-1.5 transition ${
                  veg === v ? "bg-foreground text-background" : "text-muted"
                }`}
              >
                {v === "all" ? "All" : v === "veg" ? "Veg only" : "Non-veg"}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {filtered.map((d, i) => (
            <DishCard key={d.id} dish={d} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}

function DishCard({ dish, index }: { dish: Dish; index: number }) {
  const { lines, add, setQty } = useCart();
  const { push } = useToast();
  const cartId = `food:${dish.id}`;
  const inCart = lines.find((l) => l.id === cartId);

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 6) * 0.04 }}
      className="flex gap-4 rounded-3xl border border-border bg-surface p-4"
    >
      <div className="flex-1">
        <div className="flex items-center gap-2 text-xs">
          <span
            className={`inline-flex h-4 w-4 items-center justify-center rounded border ${
              dish.veg
                ? "border-emerald-500 text-emerald-500"
                : "border-rose-500 text-rose-500"
            }`}
          >
            <Leaf className="h-2.5 w-2.5" />
          </span>
          {dish.bestseller ? (
            <span className="rounded-full bg-amber-500/15 px-2 py-0.5 font-bold text-amber-500">
              ⭐ Bestseller
            </span>
          ) : null}
        </div>
        <h3 className="mt-2 text-base font-bold">{dish.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted">{dish.description}</p>
        <div className="mt-3 flex items-center gap-3">
          <span className="text-base font-bold">{formatPrice(dish.price)}</span>
          {dish.oldPrice ? (
            <span className="text-xs text-muted line-through">
              {formatPrice(dish.oldPrice)}
            </span>
          ) : null}
          <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-xs font-bold text-success">
            <Star className="h-3 w-3 fill-current" /> {dish.rating.toFixed(1)}
          </span>
        </div>
      </div>

      <div className="flex w-32 flex-col items-end gap-2">
        <div className="relative h-28 w-28 overflow-hidden rounded-2xl">
          <Image
            src={dish.image}
            alt={dish.name}
            fill
            sizes="112px"
            className="object-cover"
          />
        </div>
        {inCart ? (
          <div className="flex items-center gap-1 rounded-full bg-foreground px-2 py-1 text-xs font-bold text-background">
            <button
              onClick={() => setQty(cartId, inCart.qty - 1)}
              className="flex h-6 w-6 items-center justify-center"
              aria-label="Decrease"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="w-5 text-center">{inCart.qty}</span>
            <button
              onClick={() => setQty(cartId, inCart.qty + 1)}
              className="flex h-6 w-6 items-center justify-center"
              aria-label="Increase"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => {
              add({
                id: cartId,
                refId: dish.id,
                type: "food",
                name: dish.name,
                image: dish.image,
                price: dish.price,
                qty: 1,
              });
              push({
                title: "Added to cart",
                description: dish.name,
                tone: "success",
              });
            }}
            className="rounded-full bg-brand px-3 py-1.5 text-xs font-bold text-white transition hover:scale-105"
          >
            + Add
          </button>
        )}
      </div>
    </motion.article>
  );
}
