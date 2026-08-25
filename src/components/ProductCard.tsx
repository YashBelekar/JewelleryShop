import { Link } from "react-router-dom";
import { formatPrice } from "../lib/utils";
import { RatingStars } from "./shared";
import { useShopStore } from "../store/useShopStore";
import type { Product } from "../lib/types";

export default function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleWishlist, addToCart } = useShopStore();
  const inWishlist = wishlist.includes(product.id);
  const hasBadge = product.bestSeller || product.newArrival;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:shadow-xl">
      <Link to={`/product/${product.id}`} className="relative block aspect-square overflow-hidden bg-stone-50">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {hasBadge && (
          <span className="absolute left-3 top-3 rounded-full bg-amber-900 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white">
            {product.bestSeller ? "Best Seller" : "New"}
          </span>
        )}
        <button
          onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}
          aria-label="Toggle wishlist"
          className={`absolute right-3 top-3 rounded-full bg-white/90 p-2 shadow ${inWishlist ? "text-rose-600" : "text-stone-400 hover:text-rose-500"}`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={inWishlist ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z" />
          </svg>
        </button>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] uppercase tracking-widest text-stone-400">{product.category}</p>
        <Link to={`/product/${product.id}`} className="mt-1 font-medium hover:underline">{product.name}</Link>
        <div className="mt-1 flex items-center gap-2">
          <RatingStars rating={product.rating} />
          <span className="text-xs text-stone-400">({product.reviewsCount})</span>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div>
            <span className="font-serif text-lg">{formatPrice(product.price)}</span>
            <span className="ml-2 text-xs text-stone-400 line-through">{formatPrice(product.mrp)}</span>
          </div>
        </div>
        <button
          onClick={() => addToCart(product.id)}
          disabled={product.stock < 1}
          className="mt-3 rounded-full bg-stone-900 py-2 text-xs font-medium uppercase tracking-wider text-white transition hover:bg-amber-900 disabled:opacity-40"
        >
          {product.stock < 1 ? "Sold Out" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}