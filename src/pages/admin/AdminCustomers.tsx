import { db, saveDB } from "../../lib/db-store";
import { formatDate } from "../../lib/utils";
import type { User } from "../../lib/types";

export default function AdminCustomers() {
  const customers = db.users.filter((u) => u.role === "user");

  const toggleBlock = (u: User) => {
    u.blocked = !u.blocked;
    saveDB();
  };

  const remove = (id: string) => {
    db.users = db.users.filter((u) => u.id !== id);
    saveDB();
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <p className="text-xs uppercase tracking-[0.3em] text-amber-800">Engagement</p>
      <h1 className="mt-1 font-serif text-4xl">Customers</h1>

      <div className="mt-8 overflow-hidden rounded-2xl border border-stone-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 text-left text-xs uppercase tracking-wider text-stone-400">
            <tr>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Joined</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {customers.map((u) => (
              <tr key={u.id}>
                <td className="px-4 py-3 font-medium">{u.name}</td>
                <td className="px-4 py-3 text-stone-500">{u.email}</td>
                <td className="px-4 py-3 text-stone-500">{[u.city, u.state].filter(Boolean).join(", ") || "—"}</td>
                <td className="px-4 py-3 text-stone-500">{formatDate(u.createdAt)}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-3 py-1 text-xs ${u.blocked ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700"}`}>
                    {u.blocked ? "Blocked" : "Active"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => toggleBlock(u)} className="mr-2 text-amber-800">
                    {u.blocked ? "Unblock" : "Block"}
                  </button>
                  <button onClick={() => remove(u.id)} className="text-rose-700">Delete</button>
                </td>
              </tr>
            ))}
            {customers.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-stone-400">No customers yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}