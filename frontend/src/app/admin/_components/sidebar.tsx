"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bike,
  ChartLine,
  ChefHat,
  LayoutDashboard,
  Package,
  ShoppingBag,
  Tag,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Dashboard", Icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", Icon: ShoppingBag },
  { href: "/admin/restaurants", label: "Restaurants", Icon: ChefHat },
  { href: "/admin/orders", label: "Orders", Icon: Package },
  { href: "/admin/users", label: "Users", Icon: Users },
  { href: "/admin/delivery", label: "Delivery", Icon: Bike },
  { href: "/admin/analytics", label: "Analytics", Icon: ChartLine },
  { href: "/admin/coupons", label: "Coupons", Icon: Tag },
];

export function AdminSidebar() {
  const pathname = usePathname();
  return (
    <aside className="sticky top-24 hidden h-fit w-60 shrink-0 lg:block">
      <div className="rounded-3xl border border-border bg-surface p-3">
        <div className="flex items-center gap-2 px-3 py-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-foreground text-background">
            ⚡
          </span>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-muted">
              ZOMTRA
            </div>
            <div className="text-sm font-bold">Admin Console</div>
          </div>
        </div>
        <nav className="mt-2 flex flex-col gap-0.5">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-3 py-2 text-sm font-semibold transition",
                  active
                    ? "bg-foreground text-background"
                    : "text-foreground/80 hover:bg-surface-muted",
                )}
              >
                <l.Icon className="h-4 w-4" />
                {l.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-3 rounded-3xl border border-dashed border-border p-3 text-xs text-muted">
        💡 This is a demo console. Data is mock — connect MongoDB in `backend/`.
      </div>
    </aside>
  );
}
