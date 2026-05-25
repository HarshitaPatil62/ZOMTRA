import type { Metadata } from "next";
import Link from "next/link";
import {
  Bell,
  ChevronRight,
  Heart,
  Lock,
  LogOut,
  MapPin,
  Package,
  Tag,
  User,
} from "lucide-react";

export const metadata: Metadata = { title: "Your profile" };

const menu = [
  { href: "/profile/orders", label: "Orders", desc: "Across food + fashion", Icon: Package },
  { href: "/profile/addresses", label: "Saved addresses", desc: "Home, office, & more", Icon: MapPin },
  { href: "/wishlist", label: "Wishlist", desc: "Saved fashion picks", Icon: Heart },
  { href: "/offers", label: "Coupons", desc: "Available offers", Icon: Tag },
  { href: "#notify", label: "Notifications", desc: "Manage your alerts", Icon: Bell },
  { href: "#security", label: "Security", desc: "Password and sign-in", Icon: Lock },
];

export default function ProfilePage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <aside className="space-y-4">
          <div className="rounded-3xl border border-border bg-surface p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-food to-fashion text-2xl font-black text-white">
                A
              </span>
              <div>
                <div className="text-base font-bold">Aarav Sharma</div>
                <div className="text-xs text-muted">+91 98xxx xxxxx</div>
              </div>
            </div>
            <button className="mt-4 flex w-full items-center justify-between rounded-2xl border border-border bg-surface-muted px-3 py-2 text-xs">
              <span className="font-semibold">Edit profile</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="rounded-3xl border border-border bg-surface p-5">
            <h3 className="font-display text-base font-bold">ZOMTRA Pro</h3>
            <p className="mt-1 text-xs text-muted">
              Free deliveries on food + fashion. Exclusive drops. Try 30 days free.
            </p>
            <button className="btn-primary mt-3 w-full text-sm">Activate Pro</button>
          </div>
        </aside>

        <main className="space-y-3">
          <h1 className="font-display text-3xl font-black md:text-4xl">My account</h1>
          <p className="text-sm text-muted">
            Manage your orders, addresses, payments, and preferences.
          </p>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {menu.map((m) => (
              <Link
                key={m.href}
                href={m.href}
                className="group flex items-center gap-4 rounded-3xl border border-border bg-surface p-4 transition hover:border-foreground/30"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-muted text-foreground">
                  <m.Icon className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <div className="font-semibold">{m.label}</div>
                  <div className="text-xs text-muted">{m.desc}</div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted transition group-hover:translate-x-0.5 group-hover:text-foreground" />
              </Link>
            ))}
          </div>

          <button className="mt-3 flex w-full items-center justify-between rounded-3xl border border-border bg-surface p-4 text-left text-rose-500 transition hover:border-rose-500/50">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-500/10">
                <LogOut className="h-4 w-4" />
              </span>
              <span className="font-semibold">Log out</span>
            </div>
            <ChevronRight className="h-4 w-4" />
          </button>

          <p className="mt-2 inline-flex items-center gap-2 text-xs text-muted">
            <User className="h-3 w-3" /> Demo account · data is mock
          </p>
        </main>
      </div>
    </section>
  );
}
