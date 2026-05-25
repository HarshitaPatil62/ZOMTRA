"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  Bike,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Star,
  UtensilsCrossed,
} from "lucide-react";
import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/utils";

const stages = [
  { id: "confirmed", label: "Order Confirmed", desc: "We've received your order", Icon: CheckCircle2 },
  { id: "preparing", label: "Preparing", desc: "Kitchen is on it", Icon: UtensilsCrossed },
  { id: "picked-up", label: "Picked Up", desc: "Rider has the order", Icon: Package },
  { id: "out-for-delivery", label: "Out for Delivery", desc: "On the way", Icon: Bike },
  { id: "delivered", label: "Delivered", desc: "Enjoy!", Icon: MapPin },
] as const;

export function TrackView({ orderId }: { orderId?: string }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setStep((s) => (s < stages.length - 1 ? s + 1 : s));
    }, 2200);
    return () => clearInterval(id);
  }, []);

  const id = orderId ?? "ZMT4823910";

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="chip border-brand/30 bg-brand/10 text-brand">
            📦 Live tracking
          </span>
          <h1 className="mt-3 font-display text-3xl font-black md:text-5xl">
            Order #{id}
          </h1>
          <p className="mt-1 text-sm text-muted">
            ETA: <span className="font-bold text-foreground">9:18 PM</span> · in
            about <span className="font-bold text-foreground">12 minutes</span>
          </p>
        </div>
        <div className="flex gap-2">
          <button className="btn-ghost">Need help?</button>
          <Link href="/" className="btn-primary">Back home</Link>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* Map placeholder */}
        <div className="relative h-[420px] overflow-hidden rounded-[2rem] border border-border">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(255,92,36,0.25),transparent_45%),radial-gradient(ellipse_at_75%_70%,rgba(168,85,247,0.25),transparent_50%)]" />
          <div className="bg-grid absolute inset-0 opacity-30" />
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 600 400"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M 60 320 C 160 290, 220 220, 300 200 S 440 140, 540 80"
              stroke="rgb(var(--brand))"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="6 8"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 4, ease: "easeInOut" }}
            />
          </svg>
          <div className="absolute left-[10%] bottom-[18%]">
            <span className="relative flex h-4 w-4">
              <span className="absolute inset-0 animate-ping rounded-full bg-brand/60" />
              <span className="relative h-4 w-4 rounded-full bg-brand" />
            </span>
            <div className="mt-2 rounded-full bg-foreground/90 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-background">
              Restaurant
            </div>
          </div>
          <motion.div
            initial={{ left: "10%", bottom: "20%" }}
            animate={{ left: "82%", bottom: "78%" }}
            transition={{ duration: 5, ease: "easeInOut", delay: 0.5 }}
            className="absolute"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-food to-brand text-white shadow-2xl">
              <Bike className="h-5 w-5" />
            </span>
          </motion.div>
          <div className="absolute right-[10%] top-[18%]">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-foreground text-background">
              <MapPin className="h-3 w-3" />
            </span>
            <div className="mt-2 rounded-full bg-foreground/90 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-background">
              You
            </div>
          </div>
          <div className="absolute bottom-3 left-3 rounded-2xl border border-white/10 bg-black/50 px-3 py-2 text-xs text-white backdrop-blur-md">
            Live · updates every 5s
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          <div className="rounded-3xl border border-border bg-surface p-5">
            <h3 className="font-display text-lg font-bold">Your rider</h3>
            <div className="mt-3 flex items-center gap-3">
              <Image
                src="https://i.pravatar.cc/100?img=21"
                alt="Rider"
                width={48}
                height={48}
                className="h-12 w-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="text-sm font-bold">Rohit Kamble</div>
                <div className="flex items-center gap-2 text-xs text-muted">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3 w-3 text-amber-500" /> 4.9
                  </span>
                  <span>·</span>
                  <span>MH 14 AB 4582</span>
                </div>
              </div>
              <button className="flex h-9 w-9 items-center justify-center rounded-full bg-success/15 text-success">
                <Phone className="h-4 w-4" />
              </button>
              <button className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-muted">
                <MessageCircle className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-surface p-5">
            <h3 className="font-display text-lg font-bold">Status</h3>
            <ol className="relative mt-4 space-y-5">
              {stages.map((s, i) => {
                const completed = i <= step;
                const active = i === step;
                return (
                  <li key={s.id} className="relative flex items-start gap-4">
                    <span
                      className={`relative flex h-9 w-9 flex-none items-center justify-center rounded-full border ${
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
                    <div>
                      <div className={`text-sm font-bold ${completed ? "" : "text-muted"}`}>
                        {s.label}
                      </div>
                      <div className="text-xs text-muted">{s.desc}</div>
                    </div>
                    {i < stages.length - 1 ? (
                      <span
                        aria-hidden
                        className={`absolute left-[18px] top-9 h-5 w-px ${
                          completed ? "bg-success/40" : "bg-border"
                        }`}
                      />
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="rounded-3xl border border-border bg-surface p-5">
            <h3 className="font-display text-lg font-bold">Bill</h3>
            <div className="mt-3 space-y-1.5 text-sm">
              <Row label="Subtotal" value={formatPrice(1278)} />
              <Row label="Delivery" value={formatPrice(49)} />
              <Row label="Taxes" value={formatPrice(64)} />
              <div className="my-2 h-px bg-border" />
              <Row label="Paid" value={formatPrice(1391)} bold />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className={bold ? "font-bold" : "text-muted"}>{label}</span>
      <span className={bold ? "font-display text-base font-black" : "font-semibold"}>
        {value}
      </span>
    </div>
  );
}
