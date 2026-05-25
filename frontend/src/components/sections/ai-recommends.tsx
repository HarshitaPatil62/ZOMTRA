"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/utils";

type Resp = {
  reason: string;
  dishes?: { id: string; name: string; image: string; price: number; restaurantId: string }[];
  products?: { id: string; slug: string; name: string; brand: string; images: string[]; price: number }[];
};

export function AIRecommends() {
  const [data, setData] = useState<Resp | null>(null);

  useEffect(() => {
    fetch("/api/recommend", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ context: "home" }),
    })
      .then((r) => r.json())
      .then(setData)
      .catch(() => {});
  }, []);

  if (!data) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="rounded-3xl border border-dashed border-border p-8">
          <div className="skeleton h-6 w-56 rounded" />
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="skeleton aspect-[5/4] rounded-2xl" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="rounded-[2rem] border border-border bg-gradient-to-br from-fashion/10 via-brand/10 to-food/10 p-6 md:p-10">
        <span className="chip border-fashion/30 bg-fashion/10 text-fashion">
          <Sparkles className="h-3.5 w-3.5" /> AI Recommends
        </span>
        <h2 className="mt-3 font-display text-3xl font-black md:text-4xl">
          Picked for you
        </h2>
        <p className="mt-1 text-sm text-muted">{data.reason}</p>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-food">
              🍕 Food
            </h3>
            <div className="mt-3 space-y-2">
              {data.dishes?.map((d, i) => (
                <motion.div
                  key={d.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-2.5"
                >
                  <div className="relative h-12 w-12 flex-none overflow-hidden rounded-xl">
                    <Image src={d.image} alt={d.name} fill sizes="48px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold">{d.name}</div>
                  </div>
                  <span className="font-bold">{formatPrice(d.price)}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-fashion">
              👕 Fashion
            </h3>
            <div className="mt-3 space-y-2">
              {data.products?.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={`/fashion/product/${p.slug}`}
                    className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-2.5"
                  >
                    <div className="relative h-12 w-12 flex-none overflow-hidden rounded-xl">
                      <Image src={p.images[0]} alt={p.name} fill sizes="48px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold">{p.name}</div>
                      <div className="text-xs text-muted">{p.brand}</div>
                    </div>
                    <span className="font-bold">{formatPrice(p.price)}</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
