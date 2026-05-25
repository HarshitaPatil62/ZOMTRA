"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Shirt, UtensilsCrossed, X } from "lucide-react";
import { useEffect, useState } from "react";

const HIDE_KEY = "zomtra:cross-banner:hidden";

export function CrossBanner() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const v = sessionStorage.getItem(HIDE_KEY);
      if (v === "1") setHidden(true);
    } catch {}
  }, []);

  const isFood = pathname.startsWith("/food");
  const isFashion = pathname.startsWith("/fashion");
  const visible = mounted && !hidden && (isFood || isFashion);

  if (!visible) return null;

  const variant = isFood
    ? {
        href: "/fashion",
        label: "Looking for style?",
        action: "Explore Fashion",
        gradient: "from-fuchsia-500 via-violet-500 to-indigo-500",
        Icon: Shirt,
        accentText: "text-violet-200",
      }
    : {
        href: "/food",
        label: "Hungry?",
        action: "Order Food Now",
        gradient: "from-orange-500 via-rose-500 to-amber-500",
        Icon: UtensilsCrossed,
        accentText: "text-amber-100",
      };

  const Icon = variant.Icon;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 80, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 28, delay: 0.4 }}
        className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-3 sm:bottom-6"
      >
        <div className="pointer-events-auto group relative">
          <div
            aria-hidden
            className={`absolute -inset-1 rounded-full bg-gradient-to-r ${variant.gradient} opacity-50 blur-xl transition group-hover:opacity-80`}
          />

          <Link
            href={variant.href}
            className="glass-strong relative flex items-center gap-3 rounded-full py-2 pl-2 pr-3 shadow-[0_25px_60px_-20px_rgba(0,0,0,0.6)]"
          >
            <span
              className={`relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${variant.gradient} text-white`}
            >
              <span className="absolute inset-0 animate-pulse-ring rounded-full" />
              <Icon className="h-5 w-5" />
            </span>
            <div className="flex flex-col leading-tight">
              <span className="text-[11px] font-medium uppercase tracking-wider text-muted">
                {variant.label}
              </span>
              <span className="flex items-center gap-1 text-sm font-bold">
                {variant.action}
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </span>
            </div>
            <button
              onClick={(e) => {
                e.preventDefault();
                setHidden(true);
                try {
                  sessionStorage.setItem(HIDE_KEY, "1");
                } catch {}
              }}
              className="ml-1 flex h-7 w-7 items-center justify-center rounded-full text-muted hover:bg-surface-muted hover:text-foreground"
              aria-label="Dismiss"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </Link>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
