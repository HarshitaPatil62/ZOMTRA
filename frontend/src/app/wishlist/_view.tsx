"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useWishlist } from "@/components/wishlist-store";
import { fashionProducts } from "@/lib/data/fashion";
import { ProductCard } from "@/components/product-card";

export function WishlistView() {
  const { ids } = useWishlist();
  const items = fashionProducts.filter((p) => ids.includes(p.id));

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex items-end justify-between">
        <div>
          <span className="chip border-brand/30 bg-brand/10 text-brand">
            <Heart className="h-3.5 w-3.5" /> Wishlist
          </span>
          <h1 className="mt-3 font-display text-3xl font-black md:text-5xl">
            Saved for later
          </h1>
          <p className="mt-1 text-muted">{items.length} products waiting in your list.</p>
        </div>
        <Link
          href="/fashion"
          className="text-sm font-semibold text-fashion hover:underline"
        >
          Keep shopping →
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-border p-12 text-center">
          <Heart className="mx-auto h-10 w-10 text-muted" />
          <h2 className="mt-4 font-display text-2xl font-bold">
            Your wishlist is empty
          </h2>
          <p className="mt-1 text-sm text-muted">
            Tap the heart on any product to save it for later.
          </p>
          <Link href="/fashion" className="btn-primary mt-6 inline-flex">
            Browse fashion →
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {items.map((p, i) => (
            <ProductCard key={p.id} p={p} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}
