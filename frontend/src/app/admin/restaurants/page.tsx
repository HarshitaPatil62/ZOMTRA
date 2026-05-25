import Image from "next/image";
import { Pencil, Plus, Star, Trash2 } from "lucide-react";
import { restaurants } from "@/lib/data/food";
import { formatPrice } from "@/lib/utils";
import { AdminPanel, AdminTable, AdminToolbar } from "../_components/admin-table";

export const metadata = { title: "Admin · Restaurants" };

export default function AdminRestaurantsPage() {
  return (
    <AdminPanel
      title="Restaurants"
      sub={`${restaurants.length} restaurant partners onboarded`}
      action={
        <button className="btn-primary">
          <Plus className="h-4 w-4" /> Add restaurant
        </button>
      }
    >
      <AdminToolbar />

      <AdminTable>
        <thead className="border-b border-border bg-surface-muted text-left text-xs uppercase tracking-wider text-muted">
          <tr>
            <th className="px-4 py-2.5">Restaurant</th>
            <th className="px-4 py-2.5">City</th>
            <th className="px-4 py-2.5">Cuisines</th>
            <th className="px-4 py-2.5">Rating</th>
            <th className="px-4 py-2.5">Cost / 2</th>
            <th className="px-4 py-2.5"></th>
          </tr>
        </thead>
        <tbody>
          {restaurants.map((r) => (
            <tr key={r.id} className="border-b border-border last:border-0">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-10 flex-none overflow-hidden rounded-xl">
                    <Image src={r.image} alt={r.name} fill sizes="40px" className="object-cover" />
                  </div>
                  <div>
                    <div className="font-semibold">{r.name}</div>
                    <div className="text-xs text-muted">{r.area}</div>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">{r.city}</td>
              <td className="px-4 py-3 text-xs text-muted">{r.cuisines.join(" · ")}</td>
              <td className="px-4 py-3">
                <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-xs font-bold text-success">
                  <Star className="h-3 w-3 fill-current" /> {r.rating.toFixed(1)}
                </span>
              </td>
              <td className="px-4 py-3 font-semibold">{formatPrice(r.costForTwo)}</td>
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
