import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useShopStore } from "../store/useShopStore";
import { toast } from "../store/useToastStore";
import { TryOn } from "../components/TryOn";
import ProductCard from "../components/ProductCard";
import { RatingStars } from "../components/shared";
import { getProducts } from "../lib/persistence";

export default function ProductDetails() {
  const { id } = useParams();
  const products = getProducts();
  const addToCart = useShopStore((s) => s.addToCart);
  const toggleWishlist = useShopStore((s) => s.toggleWishlist);
  const wishlist = useShopStore((s) => s.wishlist);
  const product = products.find((p) => p.id === id);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"details" | "specs" | "tryon">("details");

  if (!product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <p className="font-serif text-2xl">Product not found</p>
        <Link to="/shop" className="mt-3 text-sm text-amber-800 underline">Back to shop</Link>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const inWish = wishlist.includes(product.id);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <nav className="text-sm text-stone-400">
        <Link to="/" className="hover:text-stone-700">Home</Link> /{" "}
        <Link to="/shop" className="hover:text-stone-700">Shop</Link> /{" "}
        <span className="capitalize">{product.category}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-2xl bg-stone-50">
          <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-amber-800">{product.collection}</p>
          <h1 className="mt-2 font-serif text-4xl">{product.name}</h1>
          <div className="mt-2 flex items-center gap-2">
            <RatingStars rating={product.rating} />
            <span className="text-sm text-stone-500">({product.reviewsCount} reviews)</span>
          </div>
          <p className="mt-4 leading-relaxed text-stone-600">{product.description}</p>

          <div className="mt-6 flex items-baseline gap-3">
            <p className="font-serif text-3xl">₹{product.price.toLocaleString("en-IN")}</p>
            {product.mrp > product.price && (
              <p className="text-stone-400 line-through">₹{product.mrp.toLocaleString("en-IN")}</p>
            )}
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center rounded-full border border-stone-300">
              <button className="px-3 py-2 text-lg" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <span className="w-8 text-center text-sm">{qty}</span>
              <button className="px-3 py-2 text-lg" onClick={() => setQty(qty + 1)}>+</button>
            </div>
            <button
              onClick={() => {
                addToCart(product.id, qty);
                toast("Added to cart", product.name);
              }}
              className="flex-1 rounded-full bg-[#1c1917] py-3 text-sm font-medium text-white transition hover:bg-amber-900"
            >
              Add to Cart
            </button>
          </div>

          <div className="mt-3 flex gap-3">
            <button
              onClick={() => {
                toggleWishlist(product.id);
                toast(inWish ? "Removed from wishlist" : "Saved to wishlist", product.name);
              }}
              className="flex-1 rounded-full border border-stone-300 py-3 text-sm font-medium"
            >
              {inWish ? "♥ Saved" : "♡ Wishlist"}
            </button>
            <button onClick={() => setTab("tryon")} className="flex-1 rounded-full border border-stone-300 py-3 text-sm font-medium">
              ✨ Try it On with AI
            </button>
          </div>
        </div>
      </div>

      <div className="mt-10 border-b border-stone-200">
        {(["details", "specs", "tryon"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`mr-6 border-b-2 pb-2 text-sm font-medium capitalize ${
              tab === t ? "border-stone-900 text-stone-900" : "border-transparent text-stone-400"
            }`}
          >
            {t === "tryon" ? "AI Try-On" : t}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {tab === "details" && <p className="max-w-3xl leading-relaxed text-stone-600">{product.description}</p>}
        {tab === "specs" && (
          <div className="grid max-w-2xl grid-cols-2 gap-3 text-sm">
            <Spec label="Metal" value={product.metal} />
            <Spec label="Weight" value={product.weight} />
            <Spec label="Materials" value={product.materials.join(", ")} />
            <Spec label="Gemstones" value={product.gemstones.join(", ")} />
            <Spec label="SKU" value={product.sku} />
            <Spec label="Stock" value={product.stock > 0 ? "In stock" : "Sold out"} />
          </div>
        )}
        {tab === "tryon" && <TryOn product={product} />}
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="font-serif text-2xl">You May Also Like</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-stone-100 bg-stone-50 p-3">
      <p className="text-xs uppercase tracking-wider text-stone-400">{label}</p>
      <p className="mt-1 capitalize">{value}</p>
    </div>
  );
}