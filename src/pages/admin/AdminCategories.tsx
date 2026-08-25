import { useState } from "react";
import { db, saveDB } from "../../lib/db-store";
import { generateId } from "../../lib/utils";
import type { Category } from "../../lib/types";

export default function AdminCategories() {
  const [form, setForm] = useState({ name: "", image: "" });

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    db.categories.push({
      id: form.name.toLowerCase(),
      name: form.name,
      image: form.image || "/images/categories/rings.jpg",
      description: "",
    });
    saveDB();
    setForm({ name: "", image: "" });
  };

  const rename = (cat: Category) => {
    const next = window.prompt("Rename category", cat.name);
    if (!next) return;
    cat.name = next;
    saveDB();
  };

  const remove = (id: string) => {
    db.categories = db.categories.filter((c) => c.id !== id);
    saveDB();
  };

  void generateId;

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <p className="text-xs uppercase tracking-[0.3em] text-amber-800">Catalog</p>
      <h1 className="mt-1 font-serif text-4xl">Categories</h1>

      <form onSubmit={add} className="mt-6 flex flex-wrap gap-3">
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="New category name"
          className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm"
        />
        <input
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          placeholder="Image URL"
          className="w-64 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm"
        />
        <button className="rounded-full bg-stone-900 px-5 py-2 text-sm text-white">Add</button>
      </form>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {db.categories.map((c) => (
          <div key={c.id} className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
            <img src={c.image} alt={c.name} className="aspect-video w-full object-cover" />
            <div className="flex items-center justify-between p-4">
              <div>
                <p className="font-medium">{c.name}</p>
                <p className="text-xs capitalize text-stone-400">{c.id}</p>
              </div>
              <div className="flex gap-3 text-sm">
                <button onClick={() => rename(c)} className="text-amber-800">Edit</button>
                <button onClick={() => remove(c.id)} className="text-rose-700">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}