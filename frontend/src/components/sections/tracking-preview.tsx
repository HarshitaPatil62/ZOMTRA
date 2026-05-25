"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Bike, CheckCircle2, MapPin, Package, UtensilsCrossed } from "lucide-react";

const stages = [
  { id: 1, label: "Order Confirmed", Icon: CheckCircle2, time: "8:42 PM" },
  { id: 2, label: "Preparing", Icon: UtensilsCrossed, time: "8:45 PM" },
  { id: 3, label: "Picked Up", Icon: Package, time: "9:01 PM" },
  { id: 4, label: "Out for Delivery", Icon: Bike, time: "9:08 PM" },
  { id: 5, label: "Delivered", Icon: MapPin, time: "9:18 PM" },
];

export function TrackingPreview() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <div className="grid gap-8 overflow-hidden rounded-[2.25rem] border border-border lg:grid-cols-2">
        <div className="relative bg-gradient-to-br from-fashion/20 via-brand/10 to-food/20 p-8 lg:p-12">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />
          <div className="relative">
            <span className="chip mb-4 inline-flex border-brand/30 bg-brand/10 text-brand">
              📍 Live Tracking
            </span>
            <h2 className="font-display text-3xl font-black md:text-4xl">
              Watch your order travel from kitchen to doorstep
            </h2>
            <p className="mt-3 max-w-md text-sm text-muted md:text-base">
              Animated timeline, rider details, and a live map (coming soon).
              Both food and fashion orders get the same beautiful flow.
            </p>
            <Link
              href="/track"
              className="btn-primary mt-6 inline-flex"
            >
              Track an order →
            </Link>
          </div>
        </div>

        <div className="relative bg-surface p-8 lg:p-12">
          <ol className="relative space-y-5">
            {stages.map((s, i) => {
              const completed = i <= 2;
              const active = i === 2;
              return (
                <motion.li
                  key={s.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative flex items-center gap-4"
                >
                  <span
                    className={`relative flex h-10 w-10 flex-none items-center justify-center rounded-full border ${
                      completed
                        ? "border-success/40 bg-success/15 text-success"
                        : "border-border bg-surface-muted text-muted"
                    }`}
                  >
                    {active ? (
                      <span className="absolute inset-0 animate-pulse-ring rounded-full" />
                    ) : null}
                    <s.Icon className="h-4 w-4" />
                  </span>
                  <div className="flex-1">
                    <div
                      className={`text-sm font-semibold ${
                        completed ? "text-foreground" : "text-muted"
                      }`}
                    >
                      {s.label}
                    </div>
                    <div className="text-xs text-muted">{s.time}</div>
                  </div>
                  {i < stages.length - 1 ? (
                    <span
                      aria-hidden
                      className={`absolute left-5 top-10 h-5 w-px ${
                        completed ? "bg-success/40" : "bg-border"
                      }`}
                    />
                  ) : null}
                </motion.li>
              );
            })}
          </ol>

          <div className="mt-8 flex items-center gap-3 rounded-2xl border border-border bg-surface-muted p-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-food to-brand text-white">
              <Bike className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold">Rohit · 4.9 ★</div>
              <div className="truncate text-xs text-muted">
                MH 14 · Honda Activa · 5 mins away
              </div>
            </div>
            <button className="rounded-full bg-foreground px-3 py-2 text-xs font-bold text-background">
              Call
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
