import { useState } from "react";
import type { FormEvent } from "react";
import type { Product } from "../lib/types";
import { SectionHeading, RatingStars } from "./shared";
import ProductCard from "./ProductCard";
import { db, saveDB } from "../lib/db-store";

const TESTIMONIALS = [
  { name: "Sneha K.", text: "The AI try-on convinced me to finally buy a necklace online. It looks exactly like the preview!", rating: 5 },
  { name: "Aarav P.", text: "Bought an engagement ring here. The craft, the packaging — everything felt premium.", rating: 5 },
  { name: "Meera J.", text: "Received as a gift and absolutely loved it. FedEx free insured shipping too.", rating: 4 },
  { name: "Kabir S.", text: "Customer support helped me resize within a week. Highly recommended.", rating: 5 },
];

export function LowerHomeSections({ products }: { products: Product[] }) {
  return (
    <div>
      {/* New arrivals */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Just landed" title="New Arrivals" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-stone-900 py-14 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:grid-cols-2 lg:grid-cols-4">
          <Feature icon="✦" title="Certified Stones" text="Lab-certified diamonds and gemstones." />
          <Feature icon="⟡" title="Hallmarked Gold" text="BIS hallmarked 18k & 22k gold." />
          <Feature icon="➤" title="Free Insured Shipping" text="Across India on orders above ₹15,000." />
          <Feature icon="❣" title="Lifetime Polish" text="Free cleaning & polish, forever." />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Happy clients" title="What Our Customers Say" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="rounded-2xl border border-stone-200 p-6">
                <RatingStars rating={t.rating} />
                <p className="mt-3 text-sm leading-relaxed text-stone-600">“{t.text}”</p>
                <p className="mt-4 text-sm font-medium">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <FaqSection />

      {/* Newsletter */}
      <Newsletter />
    </div>
  );
}

function Feature({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <div>
      <span className="text-amber-400">{icon}</span>
      <p className="mt-3 font-serif text-lg">{title}</p>
      <p className="mt-1 text-sm text-stone-400">{text}</p>
    </div>
  );
}

function FaqSection() {
  const faqs = db.faqs;
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section className="pb-14">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading eyebrow="Good to know" title="Frequently Asked Questions" />
        <div className="divide-y divide-stone-200 rounded-2xl border border-stone-200">
          {faqs.map((f) => (
            <div key={f.id}>
              <button onClick={() => setOpen(open === f.id ? null : f.id)} className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium">
                {f.question}
                <span>{open === f.id ? "–" : "+"}</span>
              </button>
              {open === f.id && <p className="px-5 pb-4 text-sm text-stone-600">{f.answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    const bag = (db as unknown as { subscribers?: string[] });
    bag.subscribers = [...(bag.subscribers ?? []), email];
    saveDB();
    setSent(true);
  };
  return (
    <section className="bg-amber-900 py-14 text-white">
      <div className="mx-auto max-w-xl px-6 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-200">Newsletter</p>
        <h2 className="mt-2 font-serif text-3xl">Join the Aurelle Circle</h2>
        <p className="mt-2 text-sm text-amber-100">Exclusive previews, private sales and care tips. No spam.</p>
        {sent ? (
          <p className="mt-6 rounded-full bg-white/15 py-3 text-sm">Thank you for subscribing! ✨</p>
        ) : (
          <form onSubmit={submit} className="mt-6 flex gap-2">
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              required
              placeholder="Your email address"
              className="w-full rounded-full bg-white/15 px-5 py-3 text-sm placeholder-white/60 focus:outline-none"
            />
            <button className="rounded-full bg-white px-6 py-3 text-sm font-medium text-amber-900">Subscribe</button>
          </form>
        )}
      </div>
    </section>
  );
}