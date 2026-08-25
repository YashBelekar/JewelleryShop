import { Link } from "react-router-dom";
import { db } from "../../lib/db-store";
import { formatPrice, formatDate } from "../../lib/utils";

const NAV = [
  { to: "/admin", label: "Dashboard", end: true },
  { to: "/admin/products", label: "Products" },
  { to: "/admin/categories", label: "Categories" },
  { to: "/admin/collections", label: "Collections" },
  { to: "/admin/orders", label: "Orders & Sales" },
  { to: "/admin/customers", label: "Customers" },
  { to: "/admin/ai-records", label: "AI Records" },
  { to: "/admin/cms", label: "CMS & Settings" },
];

export default function AdminDashboard() {
  const revenue = db.orders.reduce((n, o) => n + o.total, 0);
  const pendingOrders = db.orders.filter((o) => o.deliveryStatus === "processing").length;
  const stockLow = db.products.filter((p) => p.stock < 6).length;

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-amber-800">Aurelle Admin</p>
          <h1 className="mt-1 font-serif text-4xl">Dashboard</h1>
        </div>
        <Link to="/" className="rounded-full border border-stone-300 px-5 py-2 text-sm">View storefront →</Link>
      </div>

      <nav className="mt-6 flex flex-wrap gap-2">
        {NAV.map((n) => (
          <Link
            key={n.to}
            to={n.to}
            className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm hover:border-stone-900"
          >
            {n.label}
          </Link>
        ))}
      </nav>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Total Revenue" value={formatPrice(revenue)} />
        <Stat label="Orders" value={`${db.orders.length}`} />
        <Stat label="Products" value={`${db.products.length}`} />
        <Stat label="Customers" value={`${db.users.filter((u) => u.role === "user").length}`} />
        <Stat label="Pending Orders" value={`${pendingOrders}`} />
        <Stat label="Low Stock" value={`${stockLow}`} />
        <Stat label="AI Try-Ons" value={`${db.aiImages.length}`} />
        <Stat label="Enquiries" value={`${db.enquiries.length}`} />
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="font-serif text-2xl">Recent Orders</h2>
          {db.orders.length === 0 ? (
            <p className="mt-4 text-sm text-stone-400">No orders yet.</p>
          ) : (
            <div className="mt-4 divide-y divide-stone-100">
              {db.orders.slice(0, 5).map((o) => (
                <div key={o.id} className="flex items-center justify-between py-3 text-sm">
                  <div>
                    <p className="font-medium">{o.customerName}</p>
                    <p className="text-xs text-stone-400">{formatDate(o.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{formatPrice(o.total)}</p>
                    <p className="text-xs capitalize text-stone-400">{o.deliveryStatus}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="font-serif text-2xl">Latest Enquiries</h2>
          {db.enquiries.length === 0 ? (
            <p className="mt-4 text-sm text-stone-400">No enquiries yet.</p>
          ) : (
            <div className="mt-4 divide-y divide-stone-100">
              {db.enquiries.slice(0, 5).map((e) => (
                <div key={e.id} className="py-3 text-sm">
                  <p className="font-medium">{e.subject}</p>
                  <p className="text-xs text-stone-400">{e.userName} · {formatDate(e.createdAt)}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5">
      <p className="text-2xl font-serif">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-wider text-stone-400">{label}</p>
    </div>
  );
}