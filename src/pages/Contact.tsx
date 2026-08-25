import { useState } from "react";
import { db, saveDB } from "../lib/db-store";

export default function Contact() {
  const s = db.settings;
  const [sent, setSent] = useState(false);
  const userId = "";
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget as HTMLFormElement);
    db.enquiries.unshift({
      id: "enq_" + Date.now(),
      userId,
      userName: String(fd.get("name")),
      email: String(fd.get("email")),
      phone: String(fd.get("phone")),
      subject: String(fd.get("subject")),
      message: String(fd.get("message")),
      status: "new",
      createdAt: new Date().toISOString(),
    });
    saveDB();
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-800">Get in touch</p>
        <h1 className="mt-3 font-serif text-5xl">Contact Us</h1>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <div>
          {sent ? (
            <div className="rounded-2xl bg-emerald-50 p-8 text-center text-emerald-800">
              <p className="font-serif text-2xl">Message received! ✨</p>
              <p className="mt-2 text-sm">Our team will reply within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input name="name" required placeholder="Your name" className="rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm" />
                <input name="email" required type="email" placeholder="Email" className="rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm" />
              </div>
              <input name="phone" placeholder="Phone (for WhatsApp)" className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm" />
              <input name="subject" required placeholder="Subject" className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm" />
              <textarea name="message" required placeholder="How can we help?" rows={5} className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm" />
              <button className="rounded-full bg-stone-900 px-8 py-3 text-sm font-medium text-white">Send message</button>
            </form>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${s.whatsapp}?text=Hi%20Aurelle!`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-emerald-600 px-6 py-2.5 text-sm text-white"
            >
              Chat on WhatsApp
            </a>
            <a href={`tel:${s.phone}`} className="rounded-full border border-stone-300 px-6 py-2.5 text-sm">Call us</a>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-stone-200 p-6">
            <p className="font-serif text-xl">Boutique</p>
            <p className="mt-2 text-sm text-stone-600">{s.address}</p>
            <p className="mt-1 text-sm text-stone-600">{s.hours}</p>
            <p className="mt-1 text-sm text-stone-600">{s.phone}</p>
            <p className="mt-1 text-sm text-stone-600">{s.email}</p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-stone-200">
            <iframe
              title="Map"
              src="https://www.google.com/maps?q=Kala%20Ghoda%2C%20Mumbai&output=embed"
              className="h-72 w-full"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}