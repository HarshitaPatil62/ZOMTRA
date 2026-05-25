"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { Flame, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { fashionProducts } from "@/lib/data/fashion";
import { formatPrice } from "@/lib/utils";

function useCountdown(seconds: number) {
  const [t, setT] = useState(seconds);
  useEffect(() => {
    const id = setInterval(() => setT((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);
  const h = Math.floor(t / 3600)
    .toString()
    .padStart(2, "0");
  const m = Math.floor((t % 3600) / 60)
    .toString()
    .padStart(2, "0");
  const s = (t % 60).toString().padStart(2, "0");
  return { h, m, s };
}

export function FlashSale() {
  const items = fashionProducts.filter((p) => p.oldPrice).slice(0, 4);
  const { h, m, s } = useCountdown(5 * 3600 + 23 * 60 + 41);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="overflow-hidden rounded-[2rem] border border-border bg-gradient-to-br from-rose-500/15 via-amber-500/10 to-orange-500/15 p-6 md:p-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="chip border-rose-500/40 bg-rose-500/10 text-rose-500">
              <Flame className="h-3.5 w-3.5" /> Flash sale
            </span>
            <h2 className="mt-3 font-display text-3xl font-black md:text-4xl">
              Up to 60% off · ends today
            </h2>
            <p className="mt-1 text-sm text-muted">
              Live drops across food + fashion. New picks every hour.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-border bg-surface/70 px-4 py-2 backdrop-blur-md">
            <Zap className="h-4 w-4 text-brand" />
            <div className="font-mono text-base font-bold tabular-nums">
              {h}:{m}:{s}
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {items.map((p, i) => {
            const off = p.oldPrice
              ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
              : 0;
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  href={`/fashion/product/${p.slug}`}
                  className="group flex items-center gap-3 rounded-2xl border border-border bg-surface p-3 transition hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]"
                >
                  <div className="relative h-16 w-16 flex-none overflow-hidden rounded-xl">
                    <Image
                      src={p.images[0]}
                      alt={p.name}
                      fill
                      sizes="64px"
                      className="object-cover transition group-hover:scale-110"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{p.name}</div>
                    <div className="mt-1 flex items-center gap-2 text-xs">
                      <span className="font-bold">{formatPrice(p.price)}</span>
                      {p.oldPrice ? (
                        <span className="text-muted line-through">
                          {formatPrice(p.oldPrice)}
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-1 text-[11px] font-bold text-rose-500">
                      -{off}% off
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
