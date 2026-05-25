"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  Heart,
  RefreshCcw,
  Shield,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import { useState } from "react";
import type { FashionProduct, Review } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";
import { useCart } from "@/components/cart-store";
import { useWishlist } from "@/components/wishlist-store";
import { useToast } from "@/components/ui/toast";
import { ProductCard } from "@/components/product-card";

export function ProductDetail({
  product: p,
  related,
  reviews,
}: {
  product: FashionProduct;
  related: FashionProduct[];
  reviews: Review[];
}) {
  const [imgIdx, setImgIdx] = useState(0);
  const [size, setSize] = useState(p.sizes[0]);
  const [color, setColor] = useState(p.colors[0]?.name ?? "");
  const { add } = useCart();
  const { has, toggle } = useWishlist();
  const { push } = useToast();

  const discount =
    p.oldPrice && p.oldPrice > p.price
      ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
      : 0;

  const wished = has(p.id);

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="flex gap-3">
            <div className="hidden flex-col gap-2 md:flex">
              {p.images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setImgIdx(i)}
                  className={cn(
                    "relative h-20 w-16 overflow-hidden rounded-xl border-2 transition",
                    imgIdx === i ? "border-fashion" : "border-border",
                  )}
                >
                  <Image
                    src={img}
                    alt={p.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
            <motion.div
              key={imgIdx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative aspect-[4/5] flex-1 overflow-hidden rounded-3xl border border-border"
            >
              <Image
                src={p.images[imgIdx]}
                alt={p.name}
                fill
                priority
                sizes="(max-width:1024px) 100vw, 50vw"
                className="object-cover"
              />
              {discount > 0 ? (
                <span className="absolute left-4 top-4 rounded-full bg-success px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  -{discount}%
                </span>
              ) : null}
            </motion.div>
          </div>

          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-muted">
              {p.brand}
            </div>
            <h1 className="mt-1 font-display text-3xl font-black md:text-4xl">
              {p.name}
            </h1>
            <div className="mt-3 flex items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 font-bold text-success">
                <Star className="h-3 w-3 fill-current" /> {p.rating.toFixed(1)}
              </span>
              <span className="text-muted">
                {p.ratingCount.toLocaleString()} ratings
              </span>
            </div>

            <div className="mt-5 flex items-baseline gap-3">
              <span className="font-display text-3xl font-black">
                {formatPrice(p.price)}
              </span>
              {p.oldPrice ? (
                <span className="text-muted line-through">
                  {formatPrice(p.oldPrice)}
                </span>
              ) : null}
              {discount > 0 ? (
                <span className="text-sm font-bold text-success">
                  {discount}% off
                </span>
              ) : null}
            </div>
            <div className="text-xs text-muted">
              Inclusive of all taxes · Free delivery
            </div>

            <div className="mt-6">
              <div className="text-sm font-bold">Color: <span className="font-normal text-muted">{color}</span></div>
              <div className="mt-2 flex gap-2">
                {p.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(c.name)}
                    aria-label={c.name}
                    style={{ backgroundColor: c.hex }}
                    className={cn(
                      "h-9 w-9 rounded-full ring-offset-2 transition",
                      color === c.name
                        ? "ring-2 ring-foreground ring-offset-background"
                        : "",
                    )}
                  />
                ))}
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between">
                <div className="text-sm font-bold">Select size</div>
                <button className="text-xs font-semibold text-fashion hover:underline">
                  Size guide
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {p.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={cn(
                      "rounded-2xl border px-4 py-2 text-sm font-semibold transition",
                      size === s
                        ? "border-foreground bg-foreground text-background"
                        : "border-border hover:border-foreground",
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={() => {
                  add({
                    id: `fashion:${p.id}:${size}:${color}`,
                    refId: p.id,
                    type: "fashion",
                    name: p.name,
                    image: p.images[0],
                    price: p.price,
                    qty: 1,
                    meta: { size, color },
                  });
                  push({
                    title: "Added to bag",
                    description: `${p.name} · Size ${size}`,
                    tone: "success",
                  });
                }}
                className="btn-primary flex-1 min-w-[180px]"
              >
                <ShoppingBag className="h-4 w-4" /> Add to bag
              </button>
              <button
                onClick={() => toggle(p.id)}
                className={cn(
                  "btn-ghost",
                  wished
                    ? "border-brand bg-brand/10 text-brand"
                    : "",
                )}
              >
                <Heart
                  className={cn("h-4 w-4", wished ? "fill-current" : "")}
                />
                {wished ? "Wishlisted" : "Wishlist"}
              </button>
            </div>

            <p className="mt-7 text-sm text-foreground/85">{p.description}</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { Icon: Truck, t: "Free delivery", s: "On all orders" },
                { Icon: RefreshCcw, t: "30-day returns", s: "No questions asked" },
                { Icon: Shield, t: "100% authentic", s: "Verified brands" },
              ].map(({ Icon, t, s }) => (
                <div
                  key={t}
                  className="flex items-start gap-2 rounded-2xl border border-border bg-surface-muted p-3"
                >
                  <Icon className="mt-0.5 h-4 w-4 text-fashion" />
                  <div>
                    <div className="text-xs font-bold">{t}</div>
                    <div className="text-[11px] text-muted">{s}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="font-display text-2xl font-bold">Reviews</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {reviews.slice(0, 4).map((r) => (
            <div
              key={r.id}
              className="rounded-3xl border border-border bg-surface p-4"
            >
              <div className="flex items-center gap-3">
                <Image
                  src={r.avatar}
                  alt={r.user}
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-full object-cover"
                />
                <div>
                  <div className="text-sm font-semibold">{r.user}</div>
                  <div className="text-xs text-muted">{r.date}</div>
                </div>
                <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-xs font-bold text-success">
                  <Star className="h-3 w-3 fill-current" /> {r.rating}.0
                </span>
              </div>
              <p className="mt-3 text-sm text-foreground/85">{r.comment}</p>
            </div>
          ))}
        </div>
      </section>

      {related.length ? (
        <section className="mx-auto max-w-7xl px-4 py-10">
          <h2 className="font-display text-2xl font-bold">You may also like</h2>
          <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {related.map((r, i) => (
              <ProductCard key={r.id} p={r} index={i} />
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
