import { db, saveDB } from "../../lib/db-store";
import { formatDate } from "../../lib/utils";
import { useShopStore } from "../../store/useShopStore";

export default function AdminAI() {
  const history = useShopStore((s) => s.aiHistory);
  const removeAIResult = useShopStore((s) => s.removeAIResult);
  const all = [...history.map((h) => ({ ...h, userId: h.userId || "guest" })), ...db.aiImages];

  const removeDb = (id: string) => {
    db.aiImages = db.aiImages.filter((a) => a.id !== id);
    saveDB();
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <p className="text-xs uppercase tracking-[0.3em] text-amber-800">Engagement</p>
      <h1 className="mt-1 font-serif text-4xl">AI Try-On Records</h1>
      <p className="mt-2 text-sm text-stone-500">
        Every generated look is logged here for monitoring and moderation.
      </p>

      {all.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-stone-300 p-10 text-center text-sm text-stone-400">
          No AI try-on records yet. They will appear here as customers use the feature.
        </p>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {all.map((rec) => (
            <div key={rec.id} className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
              <img src={rec.resultUrl} alt={rec.productName} className="aspect-[3/4] w-full object-cover" />
              <div className="p-4">
                <p className="font-medium">{rec.productName}</p>
                <p className="text-xs text-stone-400">User: {rec.userId} · {formatDate(rec.createdAt)}</p>
                <div className="mt-3 flex gap-2">
                  <a href={rec.resultUrl} download className="flex-1 rounded-full border border-stone-300 py-2 text-center text-xs">
                    Download
                  </a>
                  <button
                    onClick={() => (removeAIResult(rec.id), removeDb(rec.id))}
                    className="rounded-full px-4 text-xs text-rose-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}