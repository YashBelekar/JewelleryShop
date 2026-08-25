import { Link } from "react-router-dom";
import { useShopStore } from "../store/useShopStore";
import { db } from "../lib/db-store";
import { formatDate } from "../lib/utils";
import type { User } from "../lib/types";

export function AIHistory() {
  const { aiHistory, removeAIResult, clearAIHistory } = useShopStore();
  if (!aiHistory.length)
    return (
      <div className="py-10 text-center">
        <p className="font-serif text-2xl">No AI try-ons yet</p>
        <Link to="/shop" className="mt-3 inline-block text-sm text-amber-800 underline">Try one now</Link>
      </div>
    );
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-3xl">Saved AI Looks</h1>
        <button onClick={clearAIHistory} className="text-sm text-rose-700">Clear all</button>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {aiHistory.map((img) => (
          <div key={img.id} className="overflow-hidden rounded-2xl border border-stone-200">
            <img src={img.resultUrl} alt={img.productName} className="aspect-[3/4] w-full object-cover" />
            <div className="p-4">
              <p className="font-medium">{img.productName}</p>
              <p className="text-xs text-stone-400">{formatDate(img.createdAt)}</p>
              <div className="mt-3 flex gap-2">
                <a href={img.resultUrl} download="tryon.jpg" className="flex-1 rounded-full bg-stone-900 py-2 text-center text-xs text-white">Download</a>
                <button onClick={() => removeAIResult(img.id)} className="rounded-full border border-stone-300 px-3 text-xs">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AppointmentsView({ user }: { user: User }) {
  const list = db.appointments.filter((a) => a.userId === user.id);
  if (!list.length)
    return (
      <div className="py-10 text-center">
        <p className="font-serif text-2xl">No appointments booked</p>
        <Link to="/appointment" className="mt-3 inline-block text-sm text-amber-800 underline">Book a visit</Link>
      </div>
    );
  return (
    <div>
      <h1 className="font-serif text-3xl">Appointments</h1>
      <div className="mt-6 space-y-3">
        {list.map((a) => (
          <div key={a.id} className="flex items-center justify-between rounded-2xl border border-stone-200 p-4">
            <div>
              <p className="font-medium">{a.store} · {a.date} at {a.time}</p>
              <p className="text-sm text-stone-500">{a.notes || "No notes"}</p>
            </div>
            <span className="rounded-full bg-stone-100 px-3 py-1 text-xs capitalize">{a.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EnquiriesView({ user }: { user: User }) {
  const list = db.enquiries.filter((e) => e.userId === user.id);
  if (!list.length)
    return (
      <div className="py-10 text-center">
        <p className="font-serif text-2xl">No enquiries yet</p>
        <Link to="/contact" className="mt-3 inline-block text-sm text-amber-800 underline">Contact us</Link>
      </div>
    );
  return (
    <div>
      <h1 className="font-serif text-3xl">Enquiries</h1>
      <div className="mt-6 space-y-3">
        {list.map((e) => (
          <div key={e.id} className="rounded-2xl border border-stone-200 p-4">
            <div className="flex items-center justify-between">
              <p className="font-medium">{e.subject}</p>
              <span className="rounded-full bg-stone-100 px-3 py-1 text-xs capitalize">{e.status}</span>
            </div>
            <p className="mt-2 text-sm text-stone-600">{e.message}</p>
            <p className="mt-2 text-xs text-stone-400">{formatDate(e.createdAt)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}