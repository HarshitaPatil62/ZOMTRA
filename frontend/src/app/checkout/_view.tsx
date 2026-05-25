"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "motion/react";
import {
  Banknote,
  CheckCircle2,
  CreditCard,
  Lock,
  MapPin,
  Smartphone,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/cart-store";
import { formatPrice, cn } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";

const methods = [
  { id: "razorpay", label: "Razorpay", sub: "UPI · Cards · Netbanking", Icon: Wallet, badge: "Recommended" },
  { id: "upi", label: "UPI", sub: "Google Pay · PhonePe · Paytm", Icon: Smartphone },
  { id: "card", label: "Credit / Debit Card", sub: "Visa, Mastercard, Rupay", Icon: CreditCard },
  { id: "cod", label: "Cash on Delivery", sub: "Pay when it arrives", Icon: Banknote },
] as const;

export function CheckoutView() {
  const router = useRouter();
  const { lines, subtotal, clear } = useCart();
  const { push } = useToast();
  const [method, setMethod] = useState<typeof methods[number]["id"]>("razorpay");
  const [placing, setPlacing] = useState(false);

  const tax = Math.round(subtotal * 0.05);
  const delivery = subtotal > 0 ? 49 : 0;
  const total = subtotal + tax + delivery;

  const place = async () => {
    if (lines.length === 0) {
      push({ title: "Your cart is empty" });
      return;
    }
    setPlacing(true);
    await new Promise((r) => setTimeout(r, 1100));
    const orderId = "ZMT" + Math.floor(Math.random() * 9_000_000 + 1_000_000);
    try {
      sessionStorage.setItem(
        "zomtra:last-order",
        JSON.stringify({ id: orderId, total, lines, method }),
      );
    } catch {}
    clear();
    push({
      title: "Order placed!",
      description: `Order ${orderId} confirmed`,
      tone: "success",
    });
    router.push(`/track?o=${orderId}`);
  };

  if (lines.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-black">
          Nothing to checkout yet
        </h1>
        <p className="mt-2 text-muted">Add a few items first.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/food" className="btn-primary">Order food</Link>
          <Link href="/fashion" className="btn-ghost">Shop fashion</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="font-display text-3xl font-black md:text-5xl">Checkout</h1>
      <p className="mt-1 text-sm text-muted">Almost there. Pick how you want to pay.</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          <Section title="Delivery address" icon={<MapPin className="h-4 w-4" />}>
            <div className="rounded-2xl border-2 border-foreground bg-surface p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-bold">Home · Aarav S.</div>
                  <p className="mt-1 text-sm text-muted">
                    14th Road, Bandra West, Mumbai 400050 · +91 98xxx xxxxx
                  </p>
                </div>
                <button className="text-xs font-semibold text-brand hover:underline">
                  Change
                </button>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2 text-sm">
              <button className="chip hover:border-brand">+ Add new address</button>
              <button className="chip hover:border-brand">Office</button>
              <button className="chip hover:border-brand">Mom&apos;s place</button>
            </div>
          </Section>

          <Section title="Payment method" icon={<Lock className="h-4 w-4" />}>
            <div className="grid gap-3 sm:grid-cols-2">
              {methods.map((m) => {
                const active = method === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => setMethod(m.id)}
                    className={cn(
                      "relative flex items-start gap-3 rounded-2xl border p-4 text-left transition",
                      active
                        ? "border-foreground bg-surface ring-2 ring-foreground/30"
                        : "border-border bg-surface hover:border-foreground/40",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-10 w-10 flex-none items-center justify-center rounded-xl",
                        active ? "bg-foreground text-background" : "bg-surface-muted",
                      )}
                    >
                      <m.Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{m.label}</span>
                        {("badge" in m) && m.badge ? (
                          <span className="rounded-full bg-brand/15 px-2 py-0.5 text-[10px] font-bold text-brand">
                            {m.badge}
                          </span>
                        ) : null}
                      </div>
                      <div className="text-xs text-muted">{m.sub}</div>
                    </div>
                    {active ? (
                      <CheckCircle2 className="absolute right-3 top-3 h-5 w-5 text-success" />
                    ) : null}
                  </button>
                );
              })}
            </div>

            {method === "card" ? (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 grid gap-3 rounded-2xl border border-border bg-surface-muted p-4 sm:grid-cols-2"
              >
                <Field label="Card number" placeholder="4242 4242 4242 4242" />
                <Field label="Name on card" placeholder="AARAV SHARMA" />
                <Field label="Expiry" placeholder="MM/YY" />
                <Field label="CVV" placeholder="•••" />
              </motion.div>
            ) : null}
            {method === "upi" ? (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 rounded-2xl border border-border bg-surface-muted p-4"
              >
                <Field label="Enter UPI ID" placeholder="yourname@upi" />
                <div className="mt-3 flex flex-wrap gap-2">
                  {["@okhdfcbank", "@oksbi", "@paytm", "@ybl"].map((s) => (
                    <button key={s} className="chip hover:border-brand">{s}</button>
                  ))}
                </div>
              </motion.div>
            ) : null}
          </Section>

          <Section title="Promo">
            <div className="flex gap-2">
              <input
                placeholder="Enter coupon code"
                className="flex-1 rounded-2xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-foreground"
              />
              <button className="btn-ghost">Apply</button>
            </div>
            <p className="mt-2 text-xs text-muted">Try ZOMTRA50, STYLE500, FREESHIP.</p>
          </Section>
        </div>

        <aside className="h-fit space-y-4 lg:sticky lg:top-24">
          <div className="rounded-3xl border border-border bg-surface p-5">
            <h3 className="font-display text-xl font-bold">Bill summary</h3>
            <div className="mt-4 space-y-2 text-sm">
              <Row label={`Items (${lines.length})`} value={formatPrice(subtotal)} />
              <Row label="Delivery fee" value={formatPrice(delivery)} />
              <Row label="Taxes (5%)" value={formatPrice(tax)} />
              <div className="my-3 h-px bg-border" />
              <Row label="Total" value={formatPrice(total)} bold />
            </div>
            <button
              onClick={place}
              disabled={placing}
              className="btn-primary mt-5 w-full disabled:opacity-70"
            >
              {placing ? "Placing order…" : `Place order · ${formatPrice(total)}`}
            </button>
            <div className="mt-3 flex items-center gap-2 text-[11px] text-muted">
              <Lock className="h-3 w-3" /> Secure payment · Encrypted at rest & in transit
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-border bg-surface p-5">
      <h3 className="flex items-center gap-2 font-display text-lg font-bold">
        {icon}
        {title}
      </h3>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-xs font-bold uppercase tracking-wider text-muted">
        {label}
      </span>
      <input
        placeholder={placeholder}
        className="rounded-2xl border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-foreground"
      />
    </label>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className={bold ? "font-bold" : "text-muted"}>{label}</span>
      <span className={bold ? "font-display text-xl font-black" : "font-semibold"}>
        {value}
      </span>
    </div>
  );
}
