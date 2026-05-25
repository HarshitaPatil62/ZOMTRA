import type { Metadata } from "next";
import {
  ArrowDownRight,
  ArrowUpRight,
  IndianRupee,
  Package,
  ShoppingBag,
  Users,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = { title: "Admin · Dashboard" };

const kpis = [
  { label: "Revenue (today)", value: 482310, delta: 12.4, Icon: IndianRupee, money: true },
  { label: "Orders (today)", value: 1284, delta: 8.1, Icon: Package },
  { label: "Active users", value: 24819, delta: -1.6, Icon: Users },
  { label: "Avg basket", value: 612, delta: 4.3, Icon: ShoppingBag, money: true },
];

const recentOrders = [
  ["ZMT4823910", "Aarav S.", "Food", 1391, "Delivered"],
  ["ZMT4823811", "Meera K.", "Fashion", 1299, "Out for delivery"],
  ["ZMT4822205", "Rohan D.", "Food", 769, "Delivered"],
  ["ZMT4822017", "Ishita R.", "Fashion", 4999, "Confirmed"],
  ["ZMT4821903", "Karan M.", "Food", 280, "Preparing"],
] as const;

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display text-3xl font-black md:text-4xl">Dashboard</h1>
          <p className="text-sm text-muted">A live snapshot of the business.</p>
        </div>
        <div className="flex gap-2">
          <select className="rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold">
            <option>Today</option>
            <option>This week</option>
            <option>This month</option>
          </select>
          <button className="btn-primary px-4 py-2 text-xs">Export CSV</button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-3xl border border-border bg-surface p-5">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-surface-muted">
                <k.Icon className="h-4 w-4" />
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  k.delta >= 0
                    ? "bg-success/15 text-success"
                    : "bg-rose-500/15 text-rose-500"
                }`}
              >
                {k.delta >= 0 ? (
                  <ArrowUpRight className="h-3 w-3" />
                ) : (
                  <ArrowDownRight className="h-3 w-3" />
                )}
                {Math.abs(k.delta).toFixed(1)}%
              </span>
            </div>
            <div className="mt-4 text-xs uppercase tracking-wider text-muted">
              {k.label}
            </div>
            <div className="mt-1 font-display text-2xl font-black">
              {k.money ? formatPrice(k.value) : k.value.toLocaleString()}
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-3xl border border-border bg-surface p-5 lg:col-span-2">
          <h3 className="font-display text-lg font-bold">Revenue last 7 days</h3>
          <Sparkline />
        </div>

        <div className="rounded-3xl border border-border bg-surface p-5">
          <h3 className="font-display text-lg font-bold">Top categories</h3>
          <ul className="mt-4 space-y-3">
            {[
              ["Pizza", 32],
              ["Burgers", 24],
              ["Sneakers", 19],
              ["Hoodies", 14],
              ["Watches", 11],
            ].map(([cat, pct]) => (
              <li key={cat as string}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold">{cat}</span>
                  <span className="text-muted">{pct}%</span>
                </div>
                <div className="mt-1 h-2 w-full rounded-full bg-surface-muted">
                  <div
                    style={{ width: `${pct}%` }}
                    className="h-2 rounded-full bg-gradient-to-r from-food via-brand to-fashion"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-3xl border border-border bg-surface">
        <div className="flex items-center justify-between p-5">
          <h3 className="font-display text-lg font-bold">Recent orders</h3>
          <button className="text-xs font-semibold text-brand hover:underline">View all →</button>
        </div>
        <table className="w-full text-sm">
          <thead className="border-y border-border bg-surface-muted text-left text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-5 py-2.5">Order</th>
              <th className="px-5 py-2.5">Customer</th>
              <th className="px-5 py-2.5">Type</th>
              <th className="px-5 py-2.5">Total</th>
              <th className="px-5 py-2.5">Status</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((o) => (
              <tr key={o[0]} className="border-b border-border last:border-0">
                <td className="px-5 py-3 font-mono text-xs">#{o[0]}</td>
                <td className="px-5 py-3 font-semibold">{o[1]}</td>
                <td className="px-5 py-3">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      o[2] === "Food"
                        ? "bg-food/15 text-food"
                        : "bg-fashion/15 text-fashion"
                    }`}
                  >
                    {o[2]}
                  </span>
                </td>
                <td className="px-5 py-3 font-bold">{formatPrice(o[3] as number)}</td>
                <td className="px-5 py-3">
                  <span className="rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-success">
                    {o[4]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Sparkline() {
  const data = [42, 38, 56, 49, 71, 64, 88];
  const max = Math.max(...data);
  const points = data
    .map((v, i) => `${(i / (data.length - 1)) * 100},${100 - (v / max) * 90}`)
    .join(" ");
  return (
    <div className="mt-4">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-40 w-full">
        <defs>
          <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="rgb(var(--brand))" stopOpacity="0.3" />
            <stop offset="100%" stopColor="rgb(var(--brand))" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polyline
          points={`0,100 ${points} 100,100`}
          fill="url(#g1)"
        />
        <polyline
          points={points}
          fill="none"
          stroke="rgb(var(--brand))"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="mt-2 flex justify-between text-[10px] text-muted">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
    </div>
  );
}
