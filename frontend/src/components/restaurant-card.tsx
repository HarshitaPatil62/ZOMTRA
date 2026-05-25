"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { Clock, Star, Tag } from "lucide-react";
import type { Restaurant } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

export function RestaurantCard({ r, index = 0 }: { r: Restaurant; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: (index % 6) * 0.04 }}
      whileHover={{ y: -4 }}
    >
      <Link
        href={`/food/restaurant/${r.slug}`}
        className="group block overflow-hidden rounded-3xl border border-border bg-surface transition hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={r.image}
            alt={r.name}
            fill
            sizes="(max-width:768px) 100vw, 33vw"
            className="object-cover transition duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          {r.promoted ? (
            <span className="absolute left-3 top-3 rounded-full bg-foreground/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-background">
              Promoted
            </span>
          ) : null}
          {r.offer ? (
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-black">
              <Tag className="h-3 w-3" /> {r.offer}
            </span>
          ) : null}
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="truncate text-base font-bold">{r.name}</h3>
              <p className="truncate text-xs text-muted">
                {r.cuisines.join(" · ")}
              </p>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-success/15 px-2 py-1 text-xs font-bold text-success">
              <Star className="h-3 w-3 fill-current" /> {r.rating.toFixed(1)}
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-muted">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" /> {r.deliveryMinutes} mins
            </span>
            <span>{formatPrice(r.costForTwo)} for two</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
