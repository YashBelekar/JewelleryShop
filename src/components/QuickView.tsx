import { Link } from "react-router-dom";
import { formatPrice } from "../lib/utils";
import { RatingStars, QtyPicker } from "./shared";
import type { Product } from "../lib/types";

export function QuickView({ product, onClose }: { product: Product; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div className="grid w-full max-w-2xl gap-6 rounded-2xl bg-white p-6 sm:grid-cols-2" onClick={(e) => e.stopPropagation()}>
        <img src={product.images[0]} alt={product.name} className="aspect-square w-full rounded-xl object-cover" />
        <div className="flex flex-col">
          <p className="text-xs uppercase tracking-widest text-stone-400">{product.category}</p>
          <h2 className="font-serif text-2xl">{product.name}</h2>
          <div className="mt-1 flex items-center gap-2">
            <RatingStars rating={product.rating} />
            <span className="text-xs text-stone-400">{product.reviewsCount} reviews</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-stone-600">{product.description}</p>
          <p className="mt-4 font-serif text-xl">
            {formatPrice(product.price)}
            <span className="ml-2 text-sm text-stone-400 line-through">{formatPrice(product.mrp)}</span>
          </p>
          <div className="mt-4 space-y-2 text-sm">
            <p><span className="text-stone-400">Metal:</span> {product.metal}</p>
            <p><span className="text-stone-400">Weight:</span> {product.weight}</p>
          </div>
          <div className="mt-auto flex gap-3 pt-5">
            <Link to={`/product/${product.id}`} className="flex-1 rounded-full bg-stone-900 py-2.5 text-center text-sm text-white">
              Full Details
            </Link>
            <button onClick={onClose} className="rounded-full border border-stone-300 px-4 text-sm">Close</button>
          </div>
        </div>
      </div>
    </div>
  );
}