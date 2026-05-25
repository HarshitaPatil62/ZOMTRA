import { formatPrice } from "@/lib/utils";
import { AdminPanel, AdminTable, AdminToolbar } from "../_components/admin-table";

export const metadata = { title: "Admin · Orders" };

const orders = [
  ["ZMT4823910", "Aarav Sharma", "Food", 1391, "Delivered", "Today, 9:18 PM"],
  ["ZMT4823811", "Meera Kapoor", "Fashion", 1299, "Out for delivery", "Today, 8:14 PM"],
  ["ZMT4822205", "Rohan Doshi", "Food", 769, "Delivered", "Sat, 24 May"],
  ["ZMT4822017", "Ishita Roy", "Fashion", 4999, "Confirmed", "Sat, 24 May"],
  ["ZMT4821903", "Karan Mehta", "Food", 280, "Preparing", "Today, 9:02 PM"],
  ["ZMT4821842", "Diya Shah", "Fashion", 2899, "Cancelled", "Fri, 23 May"],
  ["ZMT4820113", "Rahul Iyer", "Food", 549, "Delivered", "Fri, 23 May"],
  ["ZMT4819872", "Anaya Singh", "Fashion", 8999, "Delivered", "Thu, 22 May"],
] as const;

const statusColor: Record<string, string> = {
  Delivered: "bg-success/15 text-success",
  "Out for delivery": "bg-amber-500/15 text-amber-500",
  Confirmed: "bg-fashion/15 text-fashion",
  Preparing: "bg-food/15 text-food",
  Cancelled: "bg-rose-500/15 text-rose-500",
};

export default function AdminOrdersPage() {
  return (
    <AdminPanel
      title="Orders"
      sub="Live operations across food + fashion"
    >
      <AdminToolbar
        filters={
          <>
            <select className="h-10 rounded-2xl border border-border bg-surface-muted px-3 text-xs font-semibold">
              <option>All types</option>
              <option>Food</option>
              <option>Fashion</option>
            </select>
            <select className="h-10 rounded-2xl border border-border bg-surface-muted px-3 text-xs font-semibold">
              <option>All statuses</option>
              <option>Delivered</option>
              <option>Out for delivery</option>
              <option>Preparing</option>
              <option>Cancelled</option>
            </select>
          </>
        }
      />

      <AdminTable>
        <thead className="border-b border-border bg-surface-muted text-left text-xs uppercase tracking-wider text-muted">
          <tr>
            <th className="px-4 py-2.5">Order</th>
            <th className="px-4 py-2.5">Customer</th>
            <th className="px-4 py-2.5">Type</th>
            <th className="px-4 py-2.5">Total</th>
            <th className="px-4 py-2.5">Status</th>
            <th className="px-4 py-2.5">Time</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o[0]} className="border-b border-border last:border-0">
              <td className="px-4 py-3 font-mono text-xs">#{o[0]}</td>
              <td className="px-4 py-3 font-semibold">{o[1]}</td>
              <td className="px-4 py-3">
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
              <td className="px-4 py-3 font-bold">{formatPrice(o[3] as number)}</td>
              <td className="px-4 py-3">
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    statusColor[o[4]]
                  }`}
                >
                  {o[4]}
                </span>
              </td>
              <td className="px-4 py-3 text-xs text-muted">{o[5]}</td>
            </tr>
          ))}
        </tbody>
      </AdminTable>
    </AdminPanel>
  );
}
