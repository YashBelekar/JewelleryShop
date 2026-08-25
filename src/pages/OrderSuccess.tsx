import { Link } from "react-router-dom";
import { db } from "../lib/db-store";
import { formatPrice } from "../lib/utils";

export default function OrderSuccess() {
  const order = db.orders[0];
  if (!order) {
    return (
      <div className="py-20 text-center">
        <p className="font-serif text-3xl">No order found</p>
        <Link to="/shop" className="mt-4 inline-block rounded-full bg-stone-900 px-6 py-2.5 text-sm text-white">
          Continue shopping
        </Link>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 text-center">
      <p className="text-5xl">✨</p>
      <h1 className="mt-4 font-serif text-4xl">Thank you for your order!</h1>
      <p className="mt-3 text-stone-500">
        A confirmation with delivery updates has been sent to {order.email}.
      </p>

      <div className="mt-8 rounded-2xl border border-stone-200 p-6 text-left text-sm">
        <p><span className="text-stone-400">Order</span> #{order.id.slice(-8).toUpperCase()}</p>
        <p className="mt-2">
          <span className="text-stone-400">Date</span>{" "}
          {new Date(order.createdAt).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </p>
        <p className="mt-2"><span className="text-stone-400">Items</span> {order.items.length}</p>
        <p className="mt-2"><span className="text-stone-400">Total</span> {formatPrice(order.total)}</p>
        <p className="mt-2"><span className="text-stone-400">Payment</span> {String(order.paymentMethod).toUpperCase()}</p>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/shop" className="rounded-full border border-stone-300 px-6 py-2.5 text-sm">
          Continue shopping
        </Link>
        <Link to="/account" className="rounded-full bg-stone-900 px-6 py-2.5 text-sm text-white">
          Go to my account
        </Link>
      </div>
    </div>
  );
}