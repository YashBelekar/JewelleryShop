import { Link, useParams } from "react-router-dom";
import { db } from "../lib/db-store";
import { formatDate } from "../lib/utils";

export default function BlogPost() {
  const { slug } = useParams();
  const post = db.blogs.find((b) => b.slug === slug);
  if (!post)
    return (
      <div className="py-24 text-center">
        <p className="font-serif text-2xl">Post not found</p>
        <Link to="/blog" className="mt-3 inline-block text-sm text-amber-800 underline">Back to journal</Link>
      </div>
    );
  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <Link to="/blog" className="text-sm text-stone-400 hover:text-stone-700">Journal</Link>
      <p className="mt-4 text-xs uppercase tracking-[0.25em] text-amber-800">{post.category}</p>
      <h1 className="mt-2 font-serif text-5xl">{post.title}</h1>
      <img src={post.image} alt={post.title} className="mt-6 aspect-video w-full rounded-2xl object-cover" />
      <div className="mt-8 text-stone-600">
        {post.content.split("\n").map((p, i) => (
          <p key={i} className="text-base leading-relaxed">{p}</p>
        ))}
      </div>
      <p className="mt-8 text-sm text-stone-400">By {post.author} · {formatDate(post.createdAt)}</p>
    </div>
  );
}