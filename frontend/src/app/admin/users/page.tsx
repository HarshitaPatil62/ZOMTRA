import Image from "next/image";
import { Pencil, ShieldCheck, Trash2 } from "lucide-react";
import { AdminPanel, AdminTable, AdminToolbar } from "../_components/admin-table";

export const metadata = { title: "Admin · Users" };

const users = [
  ["Aarav Sharma", "aarav@zomtra.example", "Mumbai", 24, "12 days", "https://i.pravatar.cc/100?img=12"],
  ["Meera Kapoor", "meera@zomtra.example", "Bengaluru", 18, "8 days", "https://i.pravatar.cc/100?img=47"],
  ["Rohan Doshi", "rohan@zomtra.example", "Delhi", 33, "1 month", "https://i.pravatar.cc/100?img=15"],
  ["Ishita Roy", "ishita@zomtra.example", "Hyderabad", 14, "3 days", "https://i.pravatar.cc/100?img=32"],
  ["Karan Mehta", "karan@zomtra.example", "Pune", 9, "yesterday", "https://i.pravatar.cc/100?img=5"],
  ["Diya Shah", "diya@zomtra.example", "Ahmedabad", 27, "2 days", "https://i.pravatar.cc/100?img=23"],
] as const;

export default function AdminUsersPage() {
  return (
    <AdminPanel title="Users" sub="2.4M total · 24,819 active today">
      <AdminToolbar />
      <AdminTable>
        <thead className="border-b border-border bg-surface-muted text-left text-xs uppercase tracking-wider text-muted">
          <tr>
            <th className="px-4 py-2.5">User</th>
            <th className="px-4 py-2.5">City</th>
            <th className="px-4 py-2.5">Orders</th>
            <th className="px-4 py-2.5">Last seen</th>
            <th className="px-4 py-2.5">Pro</th>
            <th className="px-4 py-2.5"></th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u[1]} className="border-b border-border last:border-0">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <Image src={u[5]} alt={u[0]} width={32} height={32} className="h-8 w-8 rounded-full" />
                  <div>
                    <div className="font-semibold">{u[0]}</div>
                    <div className="text-xs text-muted">{u[1]}</div>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">{u[2]}</td>
              <td className="px-4 py-3 font-semibold">{u[3]}</td>
              <td className="px-4 py-3 text-xs text-muted">{u[4]}</td>
              <td className="px-4 py-3">
                <span className="inline-flex items-center gap-1 rounded-full bg-fashion/15 px-2 py-0.5 text-[10px] font-bold text-fashion">
                  <ShieldCheck className="h-3 w-3" /> Pro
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
