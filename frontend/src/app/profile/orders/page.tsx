import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Package } from "lucide-react";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = { title: "Your orders" };

const mockOrders = [
  {
    id: "ZMT4823910",
    type: "food" as const,
    title: "Neon Pizza Co.",
    items: "Truffle Pizza · Coke · Tiramisu",
    total: 1391,
    status: "Delivered",
    when: "Today, 9:18 PM",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "ZMT4823811",
    type: "fashion" as const,
    title: "ZOMTRA Originals",
    items: "Aether Tee (M, Onyx)",
    total: 1299,
    status: "Out for delivery",
    when: "Yesterday",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "ZMT4822205",
    type: "food" as const,
    title: "Tandoor Tales",
    items: "Butter Chicken · Naan · Lassi",
    total: 769,
    status: "Delivered",
    when: "Sat, 24 May",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
  },
];

export default function OrdersPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="font-display text-3xl font-black md:text-4xl">Orders</h1>
      <p className="mt-1 text-sm text-muted">A unified history across food + fashion.</p>

      <div className="mt-6 space-y-3">
        {mockOrders.map((o) => (
          <div
            key={o.id}
            className="flex items-center gap-4 rounded-3xl border border-border bg-surface p-3"
          >
            <div className="relative h-20 w-20 flex-none overflow-hidden rounded-2xl">
              <Image src={o.image} alt={o.title} fill sizes="80px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-xs">
                <span
                  className={`rounded-full px-2 py-0.5 font-bold uppercase tracking-wider ${
                    o.type === "food" ? "bg-food/15 text-food" : "bg-fashion/15 text-fashion"
                  }`}
                >
                  {o.type}
                </span>
                <span className="text-muted">#{o.id}</span>
              </div>
              <div className="mt-1 truncate font-bold">{o.title}</div>
              <div className="truncate text-xs text-muted">{o.items}</div>
              <div className="mt-1 text-xs text-muted">{o.when}</div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <div className="font-bold">{formatPrice(o.total)}</div>
              <span className="rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-success">
                {o.status}
              </span>
              <Link
                href={`/track?o=${o.id}`}
                className="rounded-full bg-foreground px-3 py-1.5 text-xs font-bold text-background"
              >
                Track
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-2 text-xs text-muted">
        <Package className="h-3 w-3" /> 3 of 24 orders shown · pull to load more
      </div>
    </section>
  );
}
