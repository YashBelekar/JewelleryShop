import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useShopStore } from "../store/useShopStore";
import ProductCard from "../components/ProductCard";
import { SEED_CATEGORIES, SEED_COLLECTIONS } from "../data/seed";
import { getProducts } from "../lib/persistence";

type Filters = { q: string; category: string; collection: string; sort: string };

export default function Shop() {
  const [params] = useSearchParams();
  const products = getProducts();
  const [filters, setFilters] = useState<Filters>({
    q: params.get("q") ?? "",
    category: params.get("category") ?? "all",
    collection: params.get("collection") ?? "all",
    sort: params.get("sort") ?? "recommended",
  });
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 9;

  const filtered = products
    .filter((p) => filters.category === "all" || p.category === filters.category)
    .filter((p) => filters.collection === "all" || p.collection === filters.collection)
    .filter((p) =>
      filters.q
        ? p.name.toLowerCase().includes(filters.q.toLowerCase()) ||
          p.description.toLowerCase().includes(filters.q.toLowerCase())
        : true
    )
    .slice()
    .sort((a, b) => {
      if (filters.sort === "price-low") return a.price - b.price;
      if (filters.sort === "price-high") return b.price - a.price;
      if (filters.sort === "rating") return b.rating - a.rating;
      return b.bestSeller === a.bestSeller ? 0 : b.bestSeller ? 1 : -1;
    });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-amber-800">Collection</p>
          <h1 className="mt-1 font-serif text-4xl">Shop All Jewels</h1>
          <p className="mt-1 text-sm text-stone-500">{filtered.length} pieces</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={filters.sort}
            onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
            className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm"
          >
            <option value="recommended">Sort: Recommended</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
          <input
            value={filters.q}
            onChange={(e) => {
              setFilters({ ...filters, q: e.target.value });
              setPage(1);
            }}
            placeholder="Search jewels…"
            className="w-44 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <FilterPill active={filters.category === "all"} onClick={() => { setFilters({ ...filters, category: "all" }); setPage(1); }} label="All" />
        {SEED_CATEGORIES.map((c) => (
          <FilterPill
            key={c.id}
            active={filters.category === c.id}
            onClick={() => { setFilters({ ...filters, category: c.id }); setPage(1); }}
            label={c.name}
          />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {SEED_COLLECTIONS.map((c) => (
          <FilterPill
            key={c.id}
            active={filters.collection === c.id}
            onClick={() => { setFilters({ ...filters, collection: c.id }); setPage(1); }}
            label={c.name}
            muted
          />
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {pageItems.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
        {pageItems.length === 0 && (
          <p className="col-span-full py-20 text-center text-stone-500">No pieces match your filters.</p>
        )}
      </div>

      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="rounded-full border border-stone-300 px-4 py-2 text-sm disabled:opacity-40">
            Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              onClick={() => setPage(n)}
              className={`h-9 w-9 rounded-full text-sm ${page === n ? "bg-stone-900 text-white" : "border border-stone-300"}`}
            >
              {n}
            </button>
          ))}
          <button disabled={page >= totalPages} onClick={() => setPage(page + 1)} className="rounded-full border border-stone-300 px-4 py-2 text-sm disabled:opacity-40">
            Next
          </button>
        </div>
      )}
    </div>
  );
}

function FilterPill({ label, active, onClick, muted }: { label: string; active: boolean; onClick: () => void; muted?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm transition ${
        active
          ? "bg-stone-900 text-white"
          : muted
            ? "bg-stone-100 text-stone-600 hover:bg-stone-200"
            : "border border-stone-300 text-stone-700 hover:border-stone-900"
      }`}
    >
      {label}
    </button>
  );
}