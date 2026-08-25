import { Link, useNavigate } from "react-router-dom";
import { useShopStore } from "../store/useShopStore";
import { useAuthStore } from "../store/useAuthStore";
import { db, saveDB } from "../lib/db-store";
import { formatPrice, generateId } from "../lib/utils";
import type { Order } from "../lib/types";

export default function Checkout() {
  const cart = useShopStore((s) => s.cart);
  const clearCart = useShopStore((s) => s.clearCart);
  const user = useAuthStore((s) => s.user);
  const nav = useNavigate();

  const items = cart.map((i) => ({
    productId: i.product.id,
    name: i.product.name,
    image: i.product.images[0],
    price: i.product.price,
    qty: i.qty,
  }));
  const subtotal = cart.reduce((n, i) => n + i.product.price * i.qty, 0);
  const shipping = subtotal > 14999 ? 0 : 995;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + shipping + tax;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget as HTMLFormElement);
    const order: Order = {
      id: generateId("ord"),
      userId: user?.id ?? "guest",
      customerName: String(fd.get("name")),
      email: String(fd.get("email")),
      phone: String(fd.get("phone")),
      address: String(fd.get("address")),
      items,
      subtotal,
      discount: 0,
      tax,
      total,
      paymentStatus: "paid",
      deliveryStatus: "processing",
      paymentMethod: String(fd.get("payment") ?? "upi"),
      createdAt: new Date().toISOString(),
    };
    db.orders.unshift(order);
    saveDB();
    clearCart();
    nav("/order-success");
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-20 text-center">
        <p className="font-serif text-3xl">Your cart is empty</p>
        <Link to="/shop" className="mt-4 inline-block rounded-full bg-stone-900 px-6 py-2.5 text-sm text-white">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="font-serif text-4xl">Checkout</h1>

      <form onSubmit={submit} className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <Section title="Contact details">
            <input name="name" required placeholder="Full name" defaultValue={user?.name ?? ""} className={inputCls} />
            <input name="email" type="email" required placeholder="Email" defaultValue={user?.email ?? ""} className={inputCls} />
            <input name="phone" required placeholder="Phone" defaultValue={user?.phone ?? ""} className={inputCls} />
          </Section>
          <Section title="Delivery address">
            <input name="address" required placeholder="Street address" defaultValue={user?.address ?? ""} className={inputCls} />
            <div className="grid gap-4 sm:grid-cols-3">
              <input name="city" required placeholder="City" defaultValue={user?.city ?? ""} className={inputCls} />
              <input name="state" required placeholder="State" defaultValue={user?.state ?? ""} className={inputCls} />
              <input name="zip" required placeholder="PIN code" defaultValue={user?.zip ?? ""} className={inputCls} />
            </div>
          </Section>
          <Section title="Payment method">
            <select name="payment" className={inputCls}>
              <option value="upi">UPI / Net Banking</option>
              <option value="card">Credit / Debit card</option>
              <option value="cod">Cash on delivery</option>
            </select>
          </Section>
        </div>

        <aside className="h-fit space-y-4 rounded-2xl border border-stone-200 bg-white p-6">
          <p className="font-serif text-xl">Order summary</p>
          <div className="space-y-3">
            {cart.map((i) => (
              <div key={i.product.id} className="flex items-center gap-3">
                <img src={i.product.images[0]} alt="" className="h-12 w-12 rounded-lg object-cover" />
                <div className="flex-1 text-sm">
                  <p>{i.product.name}</p>
                  <p className="text-xs text-stone-400">Qty {i.qty}</p>
                </div>
                <p className="text-sm">{formatPrice(i.product.price * i.qty)}</p>
              </div>
            ))}
          </div>
          <div className="space-y-1 border-t border-stone-100 pt-3 text-sm">
            <Row label="Subtotal" value={formatPrice(subtotal)} />
            <Row label="Shipping" value={shipping === 0 ? "FREE" : formatPrice(shipping)} />
            <Row label="Tax (5%)" value={formatPrice(tax)} />
            <div className="border-t border-stone-100 pt-2">
              <Row label="Total" value={formatPrice(total)} strong />
            </div>
          </div>
          <button type="submit" className="w-full rounded-full bg-stone-900 py-3 text-sm font-medium text-white hover:bg-amber-900">
            Place order
          </button>
          <p className="text-center text-xs text-stone-400">Free insured shipping over Rs. 15,000</p>
        </aside>
      </form>
    </div>
  );
}

const inputCls = "mt-1 w-full rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-2xl border border-stone-200 bg-white p-5">
      <legend className="px-2 font-serif text-lg">{title}</legend>
      <div className="space-y-3">{children}</div>
    </fieldset>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex justify-between ${strong ? "font-serif text-lg" : ""}`}>
      <span className="text-stone-500">{label}</span>
      <span>{value}</span>
    </div>
  );
}