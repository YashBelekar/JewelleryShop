const GALLERY = [
  { id: "g1", caption: "Bridal Edit - Diamond Choker", tag: "Bridal", url: "/images/products/bridal-diamond-choker.png" },
  { id: "g2", caption: "Layered Diamond Necklace", tag: "New", url: "/images/products/layered-diamond-necklace.png" },
  { id: "g3", caption: "Emerald Cascade Earrings", tag: "Bridal", url: "/images/products/emerald-cascade-earrings.png" },
  { id: "g4", caption: "Sapphire Halo Ring", tag: "Best Seller", url: "/images/products/sapphire-halo-ring.png" },
  { id: "g5", caption: "Baroque Pearl Bracelet", tag: "New", url: "/images/products/baroque-pearl-bracelet.png" },
  { id: "g6", caption: "Atelier Craftsmanship", tag: "Studio", url: "/images/hero/atelier.jpg" },
];

export default function Gallery() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-800">Moments</p>
        <h1 className="mt-3 font-serif text-4xl">The Gallery</h1>
        <p className="mt-2 text-stone-500">A visual journal of our latest designs and atelier moments.</p>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY.map((g) => (
          <div key={g.id} className="group overflow-hidden rounded-2xl border border-stone-100">
            <img src={g.url} alt={g.caption} className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105" />
            <div className="p-4">
              <p className="font-serif">{g.caption}</p>
              <p className="mt-0.5 text-xs text-stone-400">{g.tag}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}