import { useState } from "react";
import { Link } from "react-router-dom";
import { db } from "../lib/db-store";
import { formatDate } from "../lib/utils";

export default function Blog() {
  const posts = db.blogs;
  const [q, setQ] = useState("");
  const filtered = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(q.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(q.toLowerCase())
  );
  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-800">The Journal</p>
        <h1 className="mt-3 font-serif text-5xl">Aurelle Stories</h1>
        <p className="mt-2 text-stone-500">Observations from the atelier: care, craft &amp; sourcing.</p>
      </div>

      <div className="mx-auto mt-8 max-w-xl">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search stories…"
          className="w-full rounded-full border border-stone-200 bg-white px-5 py-3 text-center text-sm"
        />
      </div>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <Link key={post.id} to={`/blog/${post.slug}`} className="group">
            <div className="overflow-hidden rounded-2xl">
              <img src={post.image} alt={post.title} className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <div className="p-5">
              <p className="text-xs uppercase tracking-widest text-amber-800">{post.category}</p>
              <h2 className="mt-2 font-serif text-2xl leading-snug">{post.title}</h2>
              <p className="mt-3 line-clamp-2 text-sm text-stone-500">{post.excerpt}</p>
              <p className="mt-4 text-xs text-stone-400">{formatDate(post.createdAt)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}