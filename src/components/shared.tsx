import { Link } from "react-router-dom";
import { formatPrice, cn } from "../lib/utils";
import type { Product } from "../lib/types";

export function RatingStars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <span className="flex items-center text-amber-600" style={{ fontSize: size }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= Math.round(rating) ? "" : "opacity-30"}>★</span>
      ))}
    </span>
  );
}

export function SectionHeading({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <div className="mb-8 text-center">
      {eyebrow && <p className="text-xs font-medium uppercase tracking-[0.25em] text-amber-800">{eyebrow}</p>}
      <h2 className="mt-2 font-serif text-3xl sm:text-4xl">{title}</h2>
      <div className="mx-auto mt-3 h-px w-12 bg-stone-300" />
    </div>
  );
}

export function QtyPicker({ value, onChange, max }: { value: number; onChange: (n: number) => void; max?: number }) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-stone-300 px-3 py-2">
      <button className="text-lg" onClick={() => onChange(Math.max(1, value - 1))}>−</button>
      <span className="w-8 text-center">{value}</span>
      <button className="text-lg" onClick={() => onChange(Math.min(max ?? 99, value + 1))}>+</button>
    </div>
  );
}