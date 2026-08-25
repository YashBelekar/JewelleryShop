import { useState } from "react";
import type { FormEvent } from "react";
import { db, saveDB } from "../lib/db-store";
import { useAuthStore } from "../store/useAuthStore";

const SLOTS = ["10:30", "11:30", "12:30", "14:00", "15:00", "16:30", "18:00", "19:00"];

export default function Appointment() {
  const user = useAuthStore((s) => s.user);
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget as HTMLFormElement);
    db.appointments.unshift({
      id: "apt_" + Date.now(),
      userId: user?.id ?? "",
      userName: String(fd.get("name")) || (user?.name ?? "Guest"),
      email: String(fd.get("email")),
      phone: String(fd.get("phone")),
      date: String(fd.get("date")),
      time: String(fd.get("time")),
      store: String(fd.get("store")) || "Kala Ghoda Boutique",
      notes: String(fd.get("notes") ?? ""),
      status: "pending",
      createdAt: new Date().toISOString(),
    });
    saveDB();
    setDone(true);
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-800">Private consultations</p>
        <h1 className="mt-3 font-serif text-5xl">Book an Appointment</h1>
        <p className="mt-2 text-stone-500">Visit our boutique for a one-on-one styling session.</p>
      </div>

      {done ? (
        <div className="mt-10 rounded-2xl bg-emerald-50 p-8 text-center text-emerald-800">
          <p className="font-serif text-2xl">Appointment requested!</p>
          <p className="mt-2 text-sm">We will confirm your slot on WhatsApp within a few hours.</p>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-10 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <input name="name" required defaultValue={user?.name ?? ""} placeholder="Full name" className="rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm" />
            <input name="phone" required placeholder="Phone / WhatsApp" className="rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm" />
          </div>
          <input name="email" type="email" required defaultValue={user?.email ?? ""} placeholder="Email" className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm" />
          <div className="grid gap-4 sm:grid-cols-3">
            <input name="date" type="date" required className="rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm" />
            <select name="time" required className="rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm">
              {SLOTS.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <select name="store" className="rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm">
              <option>Kala Ghoda Boutique</option>
              <option>Bandra Studio</option>
              <option>Home consultation</option>
            </select>
          </div>
          <textarea name="notes" placeholder="What would you like to see? (optional)" rows={3} className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm" />
          <button className="rounded-full bg-stone-900 px-8 py-3 text-sm font-medium text-white">Request appointment</button>
        </form>
      )}
    </div>
  );
}