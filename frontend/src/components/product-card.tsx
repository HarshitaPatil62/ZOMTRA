"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { Heart, Star } from "lucide-react";
import type { FashionProduct } from "@/lib/types";
import { formatPrice, cn } from "@/lib/utils";
import { useWishlist } from "@/components/wishlist-store";

export function ProductCard({
  p,
  index = 0,
}: {
  p: FashionProduct;
  index?: number;
}) {
  const { has, toggle } = useWishlist();
  const wished = has(p.id);
  const discount =
    p.oldPrice && p.oldPrice > p.price
      ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
      : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: (index % 8) * 0.04 }}
      whileHover={{ y: -4 }}
      className="group relative"
    >
      <Link
        href={`/fashion/product/${p.slug}`}
        className="block overflow-hidden rounded-3xl border border-border bg-surface transition hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-surface-muted">
          <Image
            src={p.images[0]}
            alt={p.name}
            fill
            sizes="(max-width:768px) 50vw, 25vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
            <div className="flex flex-wrap gap-1">
              {p.newArrival ? (
                <span className="rounded-full bg-fashion px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  New
                </span>
              ) : null}
              {p.trending ? (
                <span className="rounded-full bg-foreground/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-background">
                  Trending
                </span>
              ) : null}
              {discount > 0 ? (
                <span className="rounded-full bg-success px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  -{discount}%
                </span>
              ) : null}
            </div>
            <button
              onClick={(e) => {
                e.preventDefault();
                toggle(p.id);
              }}
              aria-label="Wishlist"
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition",
                wished
                  ? "bg-brand text-white"
                  : "bg-white/80 text-foreground hover:bg-white",
              )}
            >
              <Heart className={cn("h-4 w-4", wished ? "fill-current" : "")} />
            </button>
          </div>
        </div>

        <div className="p-4">
          <div className="text-xs font-medium uppercase tracking-wider text-muted">
            {p.brand}
          </div>
          <h3 className="mt-1 truncate text-sm font-semibold">{p.name}</h3>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-base font-bold">{formatPrice(p.price)}</span>
            {p.oldPrice ? (
              <span className="text-xs text-muted line-through">
                {formatPrice(p.oldPrice)}
              </span>
            ) : null}
            {discount > 0 ? (
              <span className="text-xs font-bold text-success">
                {discount}% off
              </span>
            ) : null}
          </div>
          <div className="mt-2 flex items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 font-semibold text-success">
              <Star className="h-3 w-3 fill-current" /> {p.rating.toFixed(1)}
            </span>
            <span className="text-muted">
              ({p.ratingCount.toLocaleString()})
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
