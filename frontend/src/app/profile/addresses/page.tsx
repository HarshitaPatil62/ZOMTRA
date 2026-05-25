import type { Metadata } from "next";
import { Briefcase, Home, MapPin, Plus, Star } from "lucide-react";

export const metadata: Metadata = { title: "Saved addresses" };

const addresses = [
  {
    id: "1",
    label: "Home",
    Icon: Home,
    text: "14th Road, Bandra West, Mumbai 400050",
    primary: true,
  },
  {
    id: "2",
    label: "Office",
    Icon: Briefcase,
    text: "BKC Tower 3, 9th Floor, Mumbai 400051",
  },
  {
    id: "3",
    label: "Mom's place",
    Icon: Star,
    text: "Plot 22, Powai, Mumbai 400076",
  },
];

export default function AddressesPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-3xl font-black md:text-4xl">Saved addresses</h1>
      <p className="mt-1 text-sm text-muted">Manage your delivery locations.</p>

      <div className="mt-6 space-y-3">
        {addresses.map((a) => (
          <div
            key={a.id}
            className="flex items-start gap-4 rounded-3xl border border-border bg-surface p-5"
          >
            <span className="flex h-10 w-10 flex-none items-center justify-center rounded-2xl bg-surface-muted">
              <a.Icon className="h-4 w-4" />
            </span>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-bold">{a.label}</span>
                {a.primary ? (
                  <span className="rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-success">
                    Default
                  </span>
                ) : null}
              </div>
              <p className="mt-0.5 text-sm text-muted">{a.text}</p>
              <div className="mt-3 flex gap-3 text-xs font-semibold">
                <button className="text-brand hover:underline">Edit</button>
                <button className="text-muted hover:text-foreground">Set as default</button>
                <button className="text-rose-500 hover:underline">Remove</button>
              </div>
            </div>
            <MapPin className="h-4 w-4 text-muted" />
          </div>
        ))}
      </div>

      <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-3xl border border-dashed border-border bg-surface p-5 text-sm font-bold text-muted transition hover:border-foreground hover:text-foreground">
        <Plus className="h-4 w-4" /> Add a new address
      </button>
    </section>
  );
}
