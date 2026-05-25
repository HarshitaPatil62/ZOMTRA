"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Shirt, Sparkles, UtensilsCrossed } from "lucide-react";

export function SplitHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-40" />
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-16 md:pt-16 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          <span className="chip mx-auto mb-4 inline-flex border-brand/30 bg-brand/10 text-brand">
            <Sparkles className="h-3.5 w-3.5" /> One app · two cravings
          </span>
          <h1 className="font-display text-5xl font-black leading-[1.05] tracking-tight md:text-7xl">
            <span className="text-gradient-food">Order food</span>{" "}
            <span className="text-foreground/60">or</span>{" "}
            <span className="text-gradient-fashion">shop fashion</span>
            <br />
            <span className="text-foreground">in one beautiful app.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-muted md:text-lg">
            ZOMTRA combines a 30-minute food delivery network with a curated
            streetwear marketplace. Pick your mood — we&apos;ll handle the rest.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          <HeroCard
            href="/food"
            title="Food Delivery"
            tag="🍔 Hungry?"
            subtitle="Pizza, biryani, sushi & 12k+ restaurants — delivered in 30 minutes."
            cta="Order Food"
            Icon={UtensilsCrossed}
            gradient="from-orange-500 via-rose-500 to-amber-400"
            stats={[
              { label: "Restaurants", value: "12,400+" },
              { label: "Avg delivery", value: "28 min" },
              { label: "Cities", value: "84" },
            ]}
            image="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80"
          />
          <HeroCard
            href="/fashion"
            title="Fashion Store"
            tag="👕 Style?"
            subtitle="Streetwear, sneakers, watches & more — curated drops every week."
            cta="Shop Fashion"
            Icon={Shirt}
            gradient="from-fuchsia-500 via-violet-500 to-indigo-500"
            stats={[
              { label: "Brands", value: "640+" },
              { label: "New drops", value: "Weekly" },
              { label: "Free returns", value: "30 days" },
            ]}
            image="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80"
          />
        </div>
      </div>
    </section>
  );
}

function HeroCard({
  href,
  title,
  subtitle,
  cta,
  tag,
  Icon,
  gradient,
  stats,
  image,
}: {
  href: string;
  title: string;
  subtitle: string;
  cta: string;
  tag: string;
  Icon: React.ComponentType<{ className?: string }>;
  gradient: string;
  stats: { label: string; value: string }[];
  image: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 200, damping: 24 }}
      className="group relative overflow-hidden rounded-[2rem] border border-border"
    >
      <div
        className={`absolute inset-0 -z-10 bg-gradient-to-br ${gradient} opacity-90`}
        aria-hidden
      />
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center opacity-25 mix-blend-overlay transition duration-700 group-hover:scale-105"
        style={{ backgroundImage: `url(${image})` }}
        aria-hidden
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      <div className="relative flex h-full min-h-[460px] flex-col justify-between p-6 text-white sm:p-8 md:min-h-[520px]">
        <div className="flex items-start justify-between">
          <span className="chip border-white/30 bg-white/15 text-white backdrop-blur-md">
            {tag}
          </span>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md">
            <Icon className="h-6 w-6" />
          </span>
        </div>

        <div>
          <h2 className="font-display text-4xl font-black md:text-5xl">{title}</h2>
          <p className="mt-3 max-w-md text-sm text-white/85 md:text-base">
            {subtitle}
          </p>

          <div className="mt-6 grid grid-cols-3 gap-2">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-md"
              >
                <div className="text-base font-bold md:text-lg">{s.value}</div>
                <div className="text-[10px] uppercase tracking-wider text-white/70 md:text-xs">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          <Link
            href={href}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-black transition group-hover:gap-3"
          >
            {cta}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
