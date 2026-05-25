"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { foodCategories } from "@/lib/data/food";

export function FoodCategoriesStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <SectionHeader
        kicker="🍕 Cravings"
        title="What's the mood today?"
        subtitle="Six core craving categories. Tap one and we'll show you the best in your city."
        href="/food"
        cta="See all"
      />
      <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-6">
        {foodCategories.map((c, i) => (
          <motion.div
            key={c.slug}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <Link
              href={`/food/category/${c.slug}`}
              className="group block"
            >
              <div className="relative aspect-square overflow-hidden rounded-3xl border border-border">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${c.tint}`}
                />
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  sizes="(max-width:768px) 33vw, 16vw"
                  className="object-cover mix-blend-overlay transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute left-3 top-3 text-2xl drop-shadow">
                  {c.emoji}
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="text-sm font-bold text-white drop-shadow">
                    {c.name}
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function SectionHeader({
  kicker,
  title,
  subtitle,
  href,
  cta,
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  href?: string;
  cta?: string;
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {kicker ? (
          <span className="chip mb-3 inline-flex border-brand/30 bg-brand/10 text-brand">
            {kicker}
          </span>
        ) : null}
        <h2 className="font-display text-3xl font-black tracking-tight md:text-4xl">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-2 max-w-2xl text-sm text-muted md:text-base">
            {subtitle}
          </p>
        ) : null}
      </div>
      {href && cta ? (
        <Link
          href={href}
          className="text-sm font-semibold text-brand hover:underline"
        >
          {cta} →
        </Link>
      ) : null}
    </div>
  );
}
