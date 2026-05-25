import Image from "next/image";
import { Bike, Star } from "lucide-react";
import { AdminPanel, AdminTable, AdminToolbar } from "../_components/admin-table";

export const metadata = { title: "Admin · Delivery" };

const riders = [
  ["Rohit Kamble", "MH 14 AB 4582", "Mumbai · Bandra", 4.9, "On delivery", "https://i.pravatar.cc/100?img=21"],
  ["Aisha Khan", "MH 02 CD 8821", "Mumbai · Andheri", 4.8, "Idle", "https://i.pravatar.cc/100?img=49"],
  ["Sandeep Yadav", "DL 05 RR 1102", "Delhi · CP", 4.7, "Picking up", "https://i.pravatar.cc/100?img=8"],
  ["Priya Iyer", "KA 03 LL 4456", "Bengaluru · Indiranagar", 5.0, "On delivery", "https://i.pravatar.cc/100?img=44"],
  ["Mohammed Ali", "MH 47 PP 1009", "Pune · Koregaon", 4.6, "Offline", "https://i.pravatar.cc/100?img=11"],
] as const;

const statusColor: Record<string, string> = {
  "On delivery": "bg-amber-500/15 text-amber-500",
  Idle: "bg-success/15 text-success",
  "Picking up": "bg-fashion/15 text-fashion",
  Offline: "bg-rose-500/15 text-rose-500",
};

export default function AdminDeliveryPage() {
  return (
    <AdminPanel
      title="Delivery"
      sub="50,289 partner riders · 12,481 currently online"
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Active riders", value: 12_481 },
          { label: "Avg delivery time", value: "26 min" },
          { label: "On-time rate", value: "97.2%" },
        ].map((s) => (
          <div key={s.label} className="rounded-3xl border border-border bg-surface p-5">
            <div className="text-xs uppercase tracking-wider text-muted">{s.label}</div>
            <div className="mt-1 font-display text-2xl font-black">
              {typeof s.value === "number" ? s.value.toLocaleString() : s.value}
            </div>
          </div>
        ))}
      </div>

      <AdminToolbar />

      <AdminTable>
        <thead className="border-b border-border bg-surface-muted text-left text-xs uppercase tracking-wider text-muted">
          <tr>
            <th className="px-4 py-2.5">Rider</th>
            <th className="px-4 py-2.5">Vehicle</th>
            <th className="px-4 py-2.5">Zone</th>
            <th className="px-4 py-2.5">Rating</th>
            <th className="px-4 py-2.5">Status</th>
          </tr>
        </thead>
        <tbody>
          {riders.map((r) => (
            <tr key={r[1]} className="border-b border-border last:border-0">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <Image src={r[5]} alt={r[0]} width={32} height={32} className="h-8 w-8 rounded-full" />
                  <span className="font-semibold">{r[0]}</span>
                </div>
              </td>
              <td className="px-4 py-3 font-mono text-xs">
                <span className="inline-flex items-center gap-1">
                  <Bike className="h-3 w-3" /> {r[1]}
                </span>
              </td>
              <td className="px-4 py-3 text-xs text-muted">{r[2]}</td>
              <td className="px-4 py-3">
                <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-xs font-bold text-success">
                  <Star className="h-3 w-3 fill-current" /> {r[3]}
                </span>
              </td>
              <td className="px-4 py-3">
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    statusColor[r[4]]
                  }`}
                >
                  {r[4]}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </AdminTable>
    </AdminPanel>
  );
}
