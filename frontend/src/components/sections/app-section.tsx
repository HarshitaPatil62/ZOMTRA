"use client";

import { motion } from "motion/react";
import { Smartphone, Tablet } from "lucide-react";

export function AppSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 p-8 text-white md:p-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_400px_at_85%_-10%,rgba(255,92,36,0.25),transparent_55%),radial-gradient(700px_400px_at_0%_110%,rgba(168,85,247,0.25),transparent_55%)]"
        />
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.07]" />
        <div className="relative grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium backdrop-blur-md">
              📱 Get the app
            </span>
            <h2 className="mt-4 font-display text-4xl font-black leading-tight md:text-5xl">
              Your craving and your closet, in your pocket.
            </h2>
            <p className="mt-4 max-w-md text-base text-white/75">
              Faster checkout, better recommendations, exclusive in-app drops,
              and live order updates with notifications.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button className="inline-flex items-center gap-3 rounded-2xl bg-white px-5 py-3 text-zinc-950 transition hover:opacity-90">
                <Tablet className="h-6 w-6" />
                <span className="text-left">
                  <span className="block text-[10px] uppercase tracking-wider opacity-60">
                    Download on the
                  </span>
                  <span className="block text-base font-bold">iOS App Store</span>
                </span>
              </button>
              <button className="inline-flex items-center gap-3 rounded-2xl bg-white px-5 py-3 text-zinc-950 transition hover:opacity-90">
                <Smartphone className="h-6 w-6" />
                <span className="text-left">
                  <span className="block text-[10px] uppercase tracking-wider opacity-60">
                    Get it on
                  </span>
                  <span className="block text-base font-bold">Google Play</span>
                </span>
              </button>
            </div>
          </div>

          <div className="relative h-72 md:h-96">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-1/2 top-0 w-48 translate-x-1/2 rotate-[-8deg] rounded-[2rem] border border-white/10 bg-gradient-to-br from-fashion via-brand to-food p-2 shadow-2xl md:right-12 md:translate-x-0"
            >
              <div className="rounded-[1.6rem] bg-zinc-950 p-3 text-white">
                <div className="text-[10px] font-bold uppercase tracking-wider text-white/60">
                  Order #482
                </div>
                <div className="mt-1 text-sm font-bold">🍕 Truffle Pizza</div>
                <div className="mt-3 h-1.5 w-full rounded-full bg-white/10">
                  <div className="h-1.5 w-[68%] rounded-full bg-gradient-to-r from-food to-brand" />
                </div>
                <div className="mt-2 text-xs text-white/60">Out for delivery</div>
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute bottom-2 left-2 w-44 rotate-[6deg] rounded-[2rem] border border-white/10 bg-gradient-to-br from-fashion via-fashion-deep to-brand p-2 shadow-2xl md:left-16"
            >
              <div className="rounded-[1.6rem] bg-zinc-950 p-3 text-white">
                <div className="text-[10px] font-bold uppercase tracking-wider text-white/60">
                  Cart · Fashion
                </div>
                <div className="mt-1 text-sm font-bold">Aether Tee · M</div>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="text-white/60">3 items</span>
                  <span className="font-bold">₹4,127</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
