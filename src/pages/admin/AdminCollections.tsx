import { db, saveDB } from "../../lib/db-store";

export default function AdminCollections() {
  const rename = (name: string) => {
    const col = db.collections.find((c) => c.name === name);
    if (!col) return;
    const next = window.prompt("Rename collection", col.name);
    if (!next) return;
    col.name = next;
    saveDB();
  };

  const editTagline = (name: string) => {
    const col = db.collections.find((c) => c.name === name);
    if (!col) return;
    const next = window.prompt("Tagline", col.tagline);
    if (next === null) return;
    col.tagline = next;
    saveDB();
  };

  const remove = (id: string) => {
    db.collections = db.collections.filter((c) => c.id !== id);
    saveDB();
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <p className="text-xs uppercase tracking-[0.3em] text-amber-800">Catalog</p>
      <h1 className="mt-1 font-serif text-4xl">Collections</h1>
      <p className="mt-2 text-sm text-stone-500">
        Curated edits shown on the homepage and shop filters.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {db.collections.map((c) => (
          <div key={c.id} className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
            <img src={c.image} alt={c.name} className="aspect-video w-full object-cover" />
            <div className="p-4">
              <p className="font-serif text-xl">{c.name}</p>
              <p className="text-sm text-stone-500">{c.tagline}</p>
              <div className="mt-4 flex gap-3 text-sm">
                <button onClick={() => rename(c.name)} className="text-amber-800">Rename</button>
                <button onClick={() => editTagline(c.name)} className="text-amber-800">Tagline</button>
                <button onClick={() => remove(c.id)} className="ml-auto text-rose-700">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}