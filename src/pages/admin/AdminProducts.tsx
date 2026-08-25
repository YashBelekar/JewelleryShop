import { useState } from "react";
import { db, saveDB } from "../../lib/db-store";
import { formatPrice, formatDate, generateId } from "../../lib/utils";
import type { Product } from "../../lib/types";

const EMPTY: Omit<Product, "id" | "createdAt"> = {
  name: "",
  slug: "",
  description: "",
  price: 0,
  mrp: 0,
  category: "rings",
  collection: "everyday",
  images: [],
  materials: [],
  gemstones: [],
  stock: 0,
  rating: 0,
  reviewsCount: 0,
  bestSeller: false,
  newArrival: false,
  featured: false,
  sku: "",
  metal: "18k Gold",
  weight: "6.0 g",
  status: "active",
};

export default function AdminProducts() {
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState(EMPTY);
  const [active, setActive] = useState<"all" | Product["status"]>("all");

  const filtered = db.products.filter(
    (p) =>
      (active === "all" || p.status === active) &&
      (p.name.toLowerCase().includes(search.toLowerCase()) || p.category.includes(search.toLowerCase()))
  );

  const startEdit = (p: Product | null) => {
    setEditing(p);
    setForm(
      p
        ? { ...p }
        : { ...EMPTY }
    );
  };

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      Object.assign(editing, form);
    } else {
      db.products.unshift({ ...form, id: generateId("prod"), createdAt: new Date().toISOString() } as Product);
    }
    saveDB();
    setEditing(null);
  };

  const remove = (id: string) => {
    db.products = db.products.filter((p) => p.id !== id);
    saveDB();
  };

  return (
  <div className="mx-auto max-w-7xl px-6 py-10">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-amber-800">Catalog</p>
        <h1 className="mt-1 font-serif text-4xl">Products</h1>
      </div>
      <div className="flex items-center gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm"
        />
        <button onClick={() => startEdit(null)} className="rounded-full bg-stone-900 px-5 py-2 text-sm text-white">
          + Add Product
        </button>
      </div>
    </div>

    <div className="mt-6 flex gap-2">
      {(["all", "active", "inactive"] as const).map((s) => (
        <button
          key={s}
          onClick={() => setActive(s)}
          className={`rounded-full px-4 py-2 text-sm capitalize ${active === s ? "bg-stone-900 text-white" : "border border-stone-200 bg-white"}`}
        >
          {s}
        </button>
      ))}
    </div>

    <div className="mt-6 overflow-hidden rounded-2xl border border-stone-200 bg-white">
      <table className="w-full text-sm">
        <thead className="bg-stone-50 text-left text-xs uppercase tracking-wider text-stone-400">
          <tr>
            <th className="px-4 py-3">Product</th>
            <th className="px-4 py-3">Category</th>
            <th className="px-4 py-3">Price</th>
            <th className="px-4 py-3">Stock</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {filtered.map((p) => (
            <tr key={p.id}>
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <img src={p.images[0]} alt={p.name} className="h-10 w-10 rounded-lg object-cover" />
                  <div>
                    <p className="font-medium">{p.name}</p>
                    <p className="text-xs text-stone-400">{p.sku}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 capitalize">{p.category}</td>
              <td className="px-4 py-3">{formatPrice(p.price)}</td>
              <td className="px-4 py-3">{p.stock}</td>
              <td className="px-4 py-3">
                <span className={`rounded-full px-3 py-1 text-xs capitalize ${p.status === "active" ? "bg-emerald-50 text-emerald-700" : "bg-stone-100 text-stone-500"}`}>
                  {p.status}
                </span>
              </td>
              <td className="px-4 py-3 text-right">
                <button onClick={() => startEdit(p)} className="mr-2 text-amber-800">Edit</button>
                <button onClick={() => remove(p.id)} className="text-rose-700">Delete</button>
              </td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr><td colSpan={6} className="px-4 py-8 text-center text-stone-400">No products found.</td></tr>
          )}
        </tbody>
      </table>
    </div>

    {(editing !== null) && (
      <ProductForm
        editing={editing}
        form={form}
        setForm={setForm}
        onClose={() => setEditing(null)}
        onSave={save}
      />
    )}
  </div>
);
}

function ProductForm(props: {
  editing: Product | null;
  form: typeof EMPTY;
  setForm: (f: typeof EMPTY) => void;
  onClose: () => void;
  onSave: (e: React.FormEvent) => void;
}) {
const { editing, form, setForm, onClose, onSave } = props;
const set = (patch: Partial<typeof EMPTY>) => setForm({ ...form, ...patch });
return (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
    <form onSubmit={onSave} onClick={(e) => e.stopPropagation()} className="max-h-[90vh] w-full max-w-lg space-y-3 overflow-y-auto rounded-2xl bg-white p-6">
      <h2 className="font-serif text-2xl">{editing ? "Edit product" : "Add product"}</h2>
      <div className="grid grid-cols-2 gap-3">
        <Input label="Name" value={form.name} onChange={(v) => set({ name: v })} className="col-span-2" />
        <Input label="Slug" value={form.slug} onChange={(v) => set({ slug: v })} className="col-span-2" />
        <textarea
          value={form.description}
          onChange={(e) => set({ description: e.target.value })}
          placeholder="Description"
          rows={2}
          className="col-span-2 rounded-xl border border-stone-200 px-3 py-2 text-sm"
        />
        <Input label="Price (INR)" value={String(form.price)} onChange={(v) => set({ price: Number(v) || 0 })} />
        <Input label="MRP (INR)" value={String(form.mrp)} onChange={(v) => set({ mrp: Number(v) || 0 })} />
        <Input label="Stock" value={String(form.stock)} onChange={(v) => set({ stock: Number(v) || 0 })} />
        <select value={form.category} onChange={(e) => set({ category: e.target.value })} className="rounded-xl border border-stone-200 px-3 py-2 text-sm">
          {["rings", "necklaces", "earrings", "bracelets"].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <Input label="Image URL" value={form.images[0] ?? ""} onChange={(v) => set({ images: [v] })} className="col-span-2" />
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" className="flex-1 rounded-full bg-stone-900 py-2.5 text-sm text-white">{editing ? "Save changes" : "Add product"}</button>
        <button type="button" onClick={onClose} className="rounded-full border border-stone-300 px-5 text-sm">Cancel</button>
      </div>
    </form>
  </div>
);
}

function Input(props: { label: string; value: string; onChange: (v: string) => void; className?: string }) {
return (
  <div className={props.className ?? ""}>
    <label className="text-xs font-medium uppercase tracking-wider text-stone-400">{props.label}</label>
    <input
      value={props.value}
      onChange={(e) => props.onChange(e.target.value)}
      className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm"
    />
  </div>
);
}