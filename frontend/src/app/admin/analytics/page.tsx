import { AdminPanel } from "../_components/admin-table";
import { formatPrice } from "@/lib/utils";

export const metadata = { title: "Admin · Analytics" };

export default function AdminAnalyticsPage() {
  return (
    <AdminPanel
      title="Analytics"
      sub="Live BI · revenue, retention, funnel"
    >
      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["GMV (today)", formatPrice(482_310), "+12.4%"],
          ["Repeat rate (30d)", "61.4%", "+2.1%"],
          ["Conversion", "4.8%", "+0.6pp"],
        ].map(([l, v, d]) => (
          <div key={l} className="rounded-3xl border border-border bg-surface p-5">
            <div className="text-xs uppercase tracking-wider text-muted">{l}</div>
            <div className="mt-1 font-display text-3xl font-black">{v}</div>
            <div className="text-xs text-success">{d}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-3xl border border-border bg-surface p-5">
          <h3 className="font-display text-lg font-bold">Revenue split</h3>
          <div className="mt-5 space-y-4">
            {[
              ["Food", 62, "from-food to-amber-500"],
              ["Fashion", 38, "from-fashion to-fuchsia-500"],
            ].map(([name, pct, grad]) => (
              <div key={name as string}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold">{name}</span>
                  <span className="text-muted">{pct}%</span>
                </div>
                <div className="mt-1 h-3 w-full rounded-full bg-surface-muted">
                  <div
                    style={{ width: `${pct}%` }}
                    className={`h-3 rounded-full bg-gradient-to-r ${grad}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-surface p-5">
          <h3 className="font-display text-lg font-bold">Funnel</h3>
          <ul className="mt-5 space-y-3">
            {[
              ["Visits", "2.41M"],
              ["Add to cart", "612K"],
              ["Checkout started", "189K"],
              ["Order placed", "92K"],
              ["Delivered", "89K"],
            ].map(([l, v], i) => (
              <li
                key={l as string}
                className="flex items-center justify-between rounded-2xl border border-border bg-surface-muted p-3"
              >
                <span className="text-sm font-semibold">
                  {i + 1}. {l}
                </span>
                <span className="font-display text-lg font-black">{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-3xl border border-dashed border-border p-5 text-sm text-muted">
        <span className="font-bold text-foreground">📈 AI insight:</span> Pizza orders peak at 9:18 PM on Fridays — bundle pizza + drinks to lift basket size by 14%.
      </div>
    </AdminPanel>
  );
}
