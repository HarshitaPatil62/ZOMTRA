import Image from "next/image";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { fashionProducts } from "@/lib/data/fashion";
import { formatPrice } from "@/lib/utils";
import { AdminPanel, AdminTable, AdminToolbar } from "../_components/admin-table";

export const metadata = { title: "Admin · Products" };

export default function AdminProductsPage() {
  return (
    <AdminPanel
      title="Products"
      sub={`${fashionProducts.length} products in the catalog`}
      action={
        <button className="btn-primary">
          <Plus className="h-4 w-4" /> Add product
        </button>
      }
    >
      <AdminToolbar
        placeholder="Search by name, brand, slug…"
        filters={
          <>
            <select className="h-10 rounded-2xl border border-border bg-surface-muted px-3 text-xs font-semibold">
              <option>All audiences</option>
              <option>Men</option>
              <option>Women</option>
              <option>Kids</option>
            </select>
            <select className="h-10 rounded-2xl border border-border bg-surface-muted px-3 text-xs font-semibold">
              <option>All categories</option>
            </select>
          </>
        }
      />

      <AdminTable>
        <thead className="border-b border-border bg-surface-muted text-left text-xs uppercase tracking-wider text-muted">
          <tr>
            <th className="px-4 py-2.5">Product</th>
            <th className="px-4 py-2.5">Brand</th>
            <th className="px-4 py-2.5">Audience</th>
            <th className="px-4 py-2.5">Price</th>
            <th className="px-4 py-2.5">Stock</th>
            <th className="px-4 py-2.5">Status</th>
            <th className="px-4 py-2.5"></th>
          </tr>
        </thead>
        <tbody>
          {fashionProducts.map((p) => (
            <tr key={p.id} className="border-b border-border last:border-0">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-10 flex-none overflow-hidden rounded-xl">
                    <Image src={p.images[0]} alt={p.name} fill sizes="40px" className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate font-semibold">{p.name}</div>
                    <div className="text-xs text-muted">{p.slug}</div>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">{p.brand}</td>
              <td className="px-4 py-3 capitalize">{p.audience}</td>
              <td className="px-4 py-3 font-semibold">{formatPrice(p.price)}</td>
              <td className="px-4 py-3 text-muted">
                {Math.floor(20 + Math.random() * 200)}
              </td>
              <td className="px-4 py-3">
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    p.newArrival ? "bg-fashion/15 text-fashion" : "bg-success/15 text-success"
                  }`}
                >
                  {p.newArrival ? "New" : "Live"}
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
