import { db, saveDB } from "../../lib/db-store";
import { formatDate } from "../../lib/utils";

export function BlogSection() {
  const toggle = (id: string) => {
    const post = db.blogs.find((x) => x.id === id);
    if (!post) return;
    post.published = !post.published;
    saveDB();
  };
  return (
    <section>
      <h2 className="font-serif text-2xl">Blog posts</h2>
      <div className="mt-4 divide-y divide-stone-100 rounded-2xl border border-stone-200 bg-white">
        {db.blogs.map((post) => (
          <div key={post.id} className="flex items-center justify-between px-5 py-3 text-sm">
            <div>
              <p className="font-medium">{post.title}</p>
              <p className="text-xs text-stone-400">{post.category} · {formatDate(post.createdAt)}</p>
            </div>
            <button
              onClick={() => toggle(post.id)}
              className={`rounded-full px-3 py-1 text-xs ${post.published ? "bg-emerald-50 text-emerald-700" : "bg-stone-100 text-stone-500"}`}
            >
              {post.published ? "Published" : "Draft"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section>
      <h2 className="font-serif text-2xl">FAQs</h2>
      <div className="mt-4 space-y-3">
        {db.faqs.map((f) => (
          <div key={f.id} className="rounded-2xl border border-stone-200 bg-white p-4">
            <p className="font-medium">{f.question}</p>
            <textarea
              defaultValue={f.answer}
              rows={2}
              onBlur={(e) => { f.answer = e.target.value; saveDB(); }}
              className="mt-2 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function EnquirySection() {
  const markRead = (id: string) => {
    const e = db.enquiries.find((x) => x.id === id);
    if (!e) return;
    e.status = e.status === "new" ? "read" : "resolved";
    saveDB();
  };
  return (
    <section>
      <h2 className="font-serif text-2xl">Customer enquiries</h2>
      <div className="mt-4 space-y-3">
        {db.enquiries.map((e) => (
          <div key={e.id} className="flex items-start justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-4">
            <div>
              <p className="font-medium">{e.subject}</p>
              <p className="mt-1 text-sm text-stone-600">{e.message}</p>
              <p className="mt-1 text-xs text-stone-400">{e.userName} · {e.email} · {formatDate(e.createdAt)}</p>
            </div>
            <button onClick={() => markRead(e.id)} className="shrink-0 rounded-full bg-stone-900 px-4 py-2 text-xs capitalize text-white">
              Mark {e.status}
            </button>
          </div>
        ))}
        {db.enquiries.length === 0 && (
          <p className="rounded-2xl border border-dashed border-stone-300 p-8 text-center text-sm text-stone-400">
            No enquiries yet.
          </p>
        )}
      </div>
    </section>
  );
}

export { FaqSection, EnquirySection };