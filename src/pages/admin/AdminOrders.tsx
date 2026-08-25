import { db, saveDB } from "../../lib/db-store";
import { formatPrice, formatDate } from "../../lib/utils";
import type { Order } from "../../lib/types";

const PAYMENT: Order["paymentStatus"][] = ["pending", "paid", "refunded"];
const DELIVERY: Order["deliveryStatus"][] = ["processing", "shipped", "out_for_delivery", "delivered", "cancelled"];

export default function AdminOrders() {
  const orders = db.orders;
  const revenue = orders.reduce((n, o) => n + o.total, 0);
  const paid = orders.filter((o) => o.paymentStatus === "paid");
  const avg = orders.length ? Math.round(revenue / orders.length) : 0;

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <p className="text-xs uppercase tracking-[0.3em] text-amber-800">Operations</p>
      <h1 className="mt-1 font-serif text-4xl">Orders &amp; Sales</h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Stat label="Revenue" value={formatPrice(revenue)} />
        <Stat label="Paid Orders" value={`${paid.length}/${orders.length}`} />
        <Stat label="Average Order" value={formatPrice(avg)} />
      </div>

      <div className="mt-8 space-y-4">
        {orders.map((o) => (
          <div key={o.id} className="rounded-2xl border border-stone-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-medium">#{o.id.slice(-8).toUpperCase()} · {o.customerName}</p>
                <p className="text-xs text-stone-400">{formatDate(o.createdAt)} · {o.items.length} items · {o.email}</p>
              </div>
              <p className="font-serif text-xl">{formatPrice(o.total)}</p>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="text-xs uppercase tracking-wider text-stone-400">
                Payment status
                <select
                  value={o.paymentStatus}
                  onChange={(e) => { o.paymentStatus = e.target.value as Order["paymentStatus"]; saveDB(); }}
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm capitalize"
                >
                  {PAYMENT.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </label>
              <label className="text-xs uppercase tracking-wider text-stone-400">
                Delivery status
                <select
                  value={o.deliveryStatus}
                  onChange={(e) => { o.deliveryStatus = e.target.value as Order["deliveryStatus"]; saveDB(); }}
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm capitalize"
                >
                  {DELIVERY.map((s) => <option key={s} value={s}>{s.replace(/_/g, " ")}</option>)}
                </select>
              </label>
            </div>
          </div>
        ))}
        {orders.length === 0 && (
          <p className="rounded-2xl border border-dashed border-stone-300 p-10 text-center text-sm text-stone-400">
            No orders yet. Place one through the storefront to see it here.
          </p>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5">
      <p className="font-serif text-2xl">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-wider text-stone-400">{label}</p>
    </div>
  );
}