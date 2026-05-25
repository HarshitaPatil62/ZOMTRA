import { Pencil, Plus, Trash2 } from "lucide-react";
import { offers } from "@/lib/data/misc";
import { AdminPanel, AdminTable, AdminToolbar } from "../_components/admin-table";

export const metadata = { title: "Admin · Coupons" };

export default function AdminCouponsPage() {
  return (
    <AdminPanel
      title="Coupons"
      action={
        <button className="btn-primary">
          <Plus className="h-4 w-4" /> Create coupon
        </button>
      }
    >
      <AdminToolbar />
      <AdminTable>
        <thead className="border-b border-border bg-surface-muted text-left text-xs uppercase tracking-wider text-muted">
          <tr>
            <th className="px-4 py-2.5">Code</th>
            <th className="px-4 py-2.5">Title</th>
            <th className="px-4 py-2.5">Surface</th>
            <th className="px-4 py-2.5">Description</th>
            <th className="px-4 py-2.5">Status</th>
            <th className="px-4 py-2.5"></th>
          </tr>
        </thead>
        <tbody>
          {offers.map((o) => (
            <tr key={o.code} className="border-b border-border last:border-0">
              <td className="px-4 py-3 font-mono text-xs font-bold">{o.code}</td>
              <td className="px-4 py-3 font-semibold">{o.title}</td>
              <td className="px-4 py-3">
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    o.surface === "food"
                      ? "bg-food/15 text-food"
                      : "bg-fashion/15 text-fashion"
                  }`}
                >
                  {o.surface}
                </span>
              </td>
              <td className="px-4 py-3 text-xs text-muted">{o.sub}</td>
              <td className="px-4 py-3">
                <span className="rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-success">
                  Active
                </span>
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-1">
                  <button className="rounded-full p-2 text-muted hover:bg-surface-muted hover:text-foreground">
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button className="rounded-full p-2 text-rose-500 hover:bg-rose-500/10">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </AdminTable>
    </AdminPanel>
  );
}
