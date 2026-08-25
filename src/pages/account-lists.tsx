import { Link } from "react-router-dom";
import { useShopStore } from "../store/useShopStore";
import { getProducts } from "../lib/persistence";
import { formatPrice } from "../lib/utils";

export function WishlistView() {
  const wishlist = useShopStore((s) => s.wishlist);
  const toggleWishlist = useShopStore((s) => s.toggleWishlist);
  const addToCart = useShopStore((s) => s.addToCart);
  const products = getProducts();
  const items = products.filter((p) => wishlist.includes(p.id));
  if (!items.length)
    return (
      <div className="py-10 text-center">
        <p className="font-serif text-2xl">Your wishlist is empty</p>
        <Link to="/shop" className="mt-3 inline-block text-sm text-amber-800 underline">Explore the shop</Link>
      </div>
    );
  return (
    <div>
      <h1 className="font-serif text-3xl">Wishlist</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <div key={p.id} className="rounded-2xl border border-stone-200 p-4">
            <Link to={`/product/${p.id}`}>
              <img src={p.images[0]} alt={p.name} className="aspect-square w-full rounded-xl object-cover" />
            </Link>
            <p className="mt-3 font-medium">{p.name}</p>
            <p className="text-sm text-stone-500">{formatPrice(p.price)}</p>
            <div className="mt-3 flex gap-2">
              <button onClick={() => addToCart(p.id)} className="flex-1 rounded-full bg-stone-900 py-2 text-xs text-white">Add to cart</button>
              <button onClick={() => toggleWishlist(p.id)} className="rounded-full border border-stone-300 px-3 text-xs">Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CartView() {
  const { cart, updateQty, removeFromCart, clearCart } = useShopStore();
  const subtotal = cart.reduce((n, i) => n + i.product.price * i.qty, 0);
  if (!cart.length)
    return (
      <div className="py-10 text-center">
        <p className="font-serif text-2xl">Your cart is empty</p>
        <Link to="/shop" className="mt-3 inline-block text-sm text-amber-800 underline">Start shopping</Link>
      </div>
    );
  return (
    <div>
      <h1 className="font-serif text-3xl">Your Cart</h1>
      <div className="mt-6 space-y-3">
        {cart.map((i) => (
          <div key={i.product.id} className="flex items-center gap-4 rounded-2xl border border-stone-200 p-4">
            <img src={i.product.images[0]} alt={i.product.name} className="h-16 w-16 rounded-lg object-cover" />
            <div className="flex-1">
              <p className="font-medium">{i.product.name}</p>
              <p className="text-sm text-stone-500">{formatPrice(i.product.price)}</p>
            </div>
            <input
              type="number"
              min={1}
              value={i.qty}
              onChange={(e) => updateQty(i.product.id, Number(e.target.value))}
              className="w-16 rounded-lg border border-stone-200 px-2 py-1 text-center text-sm"
            />
            <button onClick={() => removeFromCart(i.product.id)} className="text-xs text-rose-700">Remove</button>
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between rounded-2xl bg-stone-900 p-5 text-white">
        <p className="font-serif text-xl">Subtotal</p>
        <p className="font-serif text-xl">{formatPrice(subtotal)}</p>
      </div>
      <div className="mt-4 flex gap-3">
        <button className="rounded-full bg-amber-800 px-6 py-2.5 text-sm text-white">Checkout</button>
        <button onClick={clearCart} className="rounded-full border border-stone-300 px-5 py-2.5 text-sm">Clear cart</button>
      </div>
    </div>
  );
}