"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/components/cart-store";
import { formatPrice } from "@/lib/utils";

const DELIVERY_FEE = 49;
const TAX_RATE = 0.05;

export function CartView() {
  const { lines, setQty, remove, subtotal, count, foodCount, fashionCount } = useCart();
  const tax = Math.round(subtotal * TAX_RATE);
  const delivery = subtotal > 0 ? DELIVERY_FEE : 0;
  const total = subtotal + tax + delivery;

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex items-end justify-between">
        <div>
          <span className="chip border-brand/30 bg-brand/10 text-brand">
            <ShoppingBag className="h-3.5 w-3.5" /> Your bag
          </span>
          <h1 className="mt-3 font-display text-3xl font-black md:text-5xl">
            Cart ({count})
          </h1>
          <p className="mt-1 text-sm text-muted">
            {foodCount} food · {fashionCount} fashion item{fashionCount === 1 ? "" : "s"}
          </p>
        </div>
        <Link href="/" className="text-sm font-semibold text-brand hover:underline">
          ← Keep shopping
        </Link>
      </div>

      {lines.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-border p-12 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-muted" />
          <h2 className="mt-4 font-display text-2xl font-bold">Your bag is empty</h2>
          <p className="mt-1 text-sm text-muted">
            Add a dish or a hoodie — we&apos;ll handle both.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/food" className="btn-primary">Order food</Link>
            <Link href="/fashion" className="btn-ghost">Shop fashion</Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="flex flex-col gap-3">
            {lines.map((line, i) => (
              <motion.article
                key={line.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex gap-4 rounded-3xl border border-border bg-surface p-3"
              >
                <div className="relative h-24 w-24 flex-none overflow-hidden rounded-2xl">
                  <Image
                    src={line.image}
                    alt={line.name}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          line.type === "food"
                            ? "bg-food/15 text-food"
                            : "bg-fashion/15 text-fashion"
                        }`}
                      >
                        {line.type}
                      </span>
                      <h3 className="mt-1 truncate font-semibold">
                        {line.name}
                      </h3>
                      {line.meta ? (
                        <div className="mt-1 text-xs text-muted">
                          {Object.entries(line.meta)
                            .map(([k, v]) => `${k}: ${v}`)
                            .join(" · ")}
                        </div>
                      ) : null}
                    </div>
                    <button
                      onClick={() => remove(line.id)}
                      className="rounded-full p-2 text-muted hover:bg-surface-muted hover:text-foreground"
                      aria-label="Remove"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-3 flex items-end justify-between">
                    <div className="flex items-center gap-1 rounded-full border border-border bg-surface-muted text-sm font-bold">
                      <button
                        onClick={() => setQty(line.id, line.qty - 1)}
                        className="flex h-8 w-8 items-center justify-center"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-8 text-center">{line.qty}</span>
                      <button
                        onClick={() => setQty(line.id, line.qty + 1)}
                        className="flex h-8 w-8 items-center justify-center"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <div className="font-bold">
                      {formatPrice(line.price * line.qty)}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <aside className="h-fit space-y-4 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-border bg-surface p-5">
              <h3 className="font-display text-xl font-bold">Bill summary</h3>
              <div className="mt-4 space-y-2 text-sm">
                <Row label="Subtotal" value={formatPrice(subtotal)} />
                <Row label="Delivery" value={formatPrice(delivery)} />
                <Row label="Taxes" value={formatPrice(tax)} />
                <div className="my-3 h-px bg-border" />
                <Row label="Total" value={formatPrice(total)} bold />
              </div>
              <Link href="/checkout" className="btn-primary mt-5 w-full">
                Proceed to checkout →
              </Link>
            </div>
            <div className="rounded-3xl border border-dashed border-border p-4 text-xs text-muted">
              💡 Tip: add ₹250 more from <Link href="/fashion" className="font-bold text-fashion hover:underline">fashion</Link> to unlock <span className="font-bold text-foreground">free delivery</span>.
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className={bold ? "font-bold" : "text-muted"}>{label}</span>
      <span className={bold ? "font-display text-xl font-black" : "font-semibold"}>{value}</span>
    </div>
  );
}
