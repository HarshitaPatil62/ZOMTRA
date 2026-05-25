"use client";

import { motion } from "motion/react";
import { Copy } from "lucide-react";
import { offers } from "@/lib/data/misc";
import { SectionHeader } from "@/components/sections/food-categories";
import { useToast } from "@/components/ui/toast";

export function OffersBanner() {
  const { push } = useToast();
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <SectionHeader
        kicker="🎁 Coupons"
        title="Pick a deal — both modes"
        subtitle="Limited-time offers across food and fashion. Tap to copy."
      />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {offers.map((o, i) => (
          <motion.button
            key={o.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            onClick={() => {
              navigator.clipboard?.writeText(o.code).catch(() => {});
              push({
                title: `Code ${o.code} copied`,
                description: o.sub,
                tone: "success",
              });
            }}
            className="group relative overflow-hidden rounded-3xl border border-border p-5 text-left"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${o.accent} opacity-90`} />
            <div className="bg-noise pointer-events-none absolute inset-0 opacity-50" />
            <div className="relative flex h-full flex-col text-white">
              <span className="text-xs font-bold uppercase tracking-widest text-white/80">
                {o.surface}
              </span>
              <h3 className="mt-2 font-display text-3xl font-black leading-none">
                {o.title}
              </h3>
              <p className="mt-2 text-sm text-white/85">{o.sub}</p>
              <div className="mt-5 flex items-center justify-between rounded-2xl border border-dashed border-white/40 bg-white/10 px-3 py-2 backdrop-blur-md">
                <span className="font-mono text-sm font-bold tracking-widest">
                  {o.code}
                </span>
                <Copy className="h-4 w-4 transition group-hover:scale-110" />
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
