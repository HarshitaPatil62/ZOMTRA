"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";
import { reviews } from "@/lib/data/misc";
import { SectionHeader } from "@/components/sections/food-categories";

export function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <SectionHeader
        kicker="💬 Reviews"
        title="Loved by 2 million+ in India"
        subtitle="Real reviews from real users — pulled live from our app store."
      />
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {reviews.map((r, i) => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="glass relative rounded-3xl p-5"
          >
            <Quote className="absolute right-4 top-4 h-6 w-6 text-brand/30" />
            <div className="flex items-center gap-3">
              <Image
                src={r.avatar}
                alt={r.user}
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover"
              />
              <div>
                <div className="text-sm font-semibold">{r.user}</div>
                <div className="text-xs text-muted">{r.date}</div>
              </div>
            </div>
            <div className="mt-3 flex gap-0.5 text-accent">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star
                  key={k}
                  className={`h-3.5 w-3.5 ${
                    k < r.rating ? "fill-current" : "opacity-30"
                  }`}
                />
              ))}
            </div>
            <p className="mt-3 text-sm text-foreground/85">{r.comment}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
