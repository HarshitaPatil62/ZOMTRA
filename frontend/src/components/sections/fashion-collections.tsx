"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { fashionCategories } from "@/lib/data/fashion";
import { SectionHeader } from "@/components/sections/food-categories";

export function FashionCollections() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <SectionHeader
        kicker="👟 Drops"
        title="Fashion collections"
        subtitle="Edits curated by our team — refreshed every Monday."
        href="/fashion"
        cta="Shop all"
      />

      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {fashionCategories.map((c, i) => (
          <motion.div
            key={c.slug}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -4 }}
          >
            <Link
              href={`/fashion/category/${c.slug}`}
              className="group relative block aspect-[4/5] overflow-hidden rounded-3xl border border-border"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${c.tint}`} />
              <Image
                src={c.image}
                alt={c.name}
                fill
                sizes="(max-width:768px) 50vw, 16vw"
                className="object-cover mix-blend-overlay transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
                <span className="text-base font-bold text-white drop-shadow">
                  {c.name}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
