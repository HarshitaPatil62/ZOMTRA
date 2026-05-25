"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  Bell,
  Heart,
  MapPin,
  Menu,
  Search,
  ShoppingBag,
  Tag,
  User,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import { useCart } from "@/components/cart-store";
import { useWishlist } from "@/components/wishlist-store";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/food", label: "Food" },
  { href: "/fashion", label: "Fashion" },
  { href: "/track", label: "Track Order" },
  { href: "/offers", label: "Offers" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const { count: wishCount } = useWishlist();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled ? "py-2" : "py-3",
      )}
    >
      <div className="mx-auto max-w-7xl px-4">
        <nav
          className={cn(
            "glass-strong flex items-center justify-between rounded-full px-3 py-2 transition-all",
            scrolled ? "shadow-[0_15px_40px_-20px_rgba(0,0,0,0.5)]" : "",
          )}
        >
          <Link href="/" className="flex items-center gap-2 px-3">
            <Logo />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-sm font-medium transition",
                      active
                        ? "text-foreground"
                        : "text-muted hover:text-foreground",
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-surface-elevated"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    ) : null}
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1.5 pr-1">
            <button
              aria-label="Search"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-muted hover:bg-surface-muted hover:text-foreground sm:flex"
            >
              <Search className="h-4 w-4" />
            </button>
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative hidden h-10 w-10 items-center justify-center rounded-full text-muted hover:bg-surface-muted hover:text-foreground sm:flex"
            >
              <Heart className="h-4 w-4" />
              {wishCount > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">
                  {wishCount}
                </span>
              ) : null}
            </Link>
            <button
              aria-label="Notifications"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-muted hover:bg-surface-muted hover:text-foreground sm:flex"
            >
              <Bell className="h-4 w-4" />
            </button>
            <ThemeToggle />
            <Link
              href="/cart"
              className="relative ml-1 flex h-10 items-center justify-center gap-1.5 rounded-full bg-foreground px-4 text-sm font-semibold text-background hover:opacity-90"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Cart</span>
              {count > 0 ? (
                <span className="ml-0.5 rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold text-white">
                  {count}
                </span>
              ) : null}
            </Link>
            <Link
              href="/login"
              className="ml-1 hidden h-10 items-center gap-1.5 rounded-full border border-border px-4 text-sm font-semibold transition hover:bg-surface-muted md:inline-flex"
            >
              <User className="h-4 w-4" />
              Login
            </Link>
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="ml-1 flex h-10 w-10 items-center justify-center rounded-full text-foreground hover:bg-surface-muted lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-background/70 backdrop-blur-md lg:hidden"
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="ml-auto flex h-full w-[88%] max-w-sm flex-col bg-surface p-6"
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="rounded-full p-2 hover:bg-surface-muted"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 flex items-center gap-2 rounded-2xl border border-border bg-surface-muted p-2">
                <MapPin className="ml-2 h-4 w-4 text-brand" />
                <div className="flex-1">
                  <div className="text-xs text-muted">Delivering to</div>
                  <div className="text-sm font-semibold">Bandra West, Mumbai</div>
                </div>
              </div>

              <ul className="mt-6 flex flex-col gap-1">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold hover:bg-surface-muted"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/wishlist"
                    className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold hover:bg-surface-muted"
                  >
                    Wishlist
                    <Heart className="h-4 w-4" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold hover:bg-surface-muted"
                  >
                    Admin
                    <Tag className="h-4 w-4" />
                  </Link>
                </li>
              </ul>

              <div className="mt-auto flex flex-col gap-2">
                <Link
                  href="/login"
                  className="btn-primary w-full"
                >
                  <User className="h-4 w-4" /> Login / Sign up
                </Link>
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function Logo() {
  return (
    <span className="flex items-center gap-2 font-display text-xl font-black tracking-tight">
      <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-food via-brand to-fashion text-white shadow-[0_10px_24px_-8px_rgb(255_24_102/0.65)]">
        <span className="text-sm">Z</span>
      </span>
      <span className="text-gradient-brand">ZOMTRA</span>
    </span>
  );
}
