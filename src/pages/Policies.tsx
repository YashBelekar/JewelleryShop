import { useState } from "react";
import { Link } from "react-router-dom";
import { db } from "../lib/db-store";

export default function Policies() {
  const s = db.settings;
  const [tab, setTab] = useState<"privacy" | "terms" | "shipping" | "faq">("privacy");
  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <h1 className="font-serif text-4xl">Store Policies</h1>
      <div className="mt-6 flex flex-wrap gap-2">
        {(["privacy", "terms", "shipping", "faq"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full px-4 py-2 text-sm capitalize ${tab === t ? "bg-stone-900 text-white" : "border border-stone-200"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="mt-8 space-y-6">
        {tab === "privacy" && <Section title="Privacy Policy" body={s.privacyPolicy} />}
        {tab === "terms" && <Section title="Terms & Conditions" body={s.termsConditions} />}
        {tab === "shipping" && <Section title="Shipping & Returns" body={s.shippingInfo} />}
        {tab === "faq" && (
          <div className="space-y-4">
            {db.faqs.map((f) => (
              <div key={f.id} className="rounded-2xl border border-stone-200 p-5">
                <p className="font-medium">{f.question}</p>
                <p className="mt-1 text-sm text-stone-600">{f.answer}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <p className="mt-10 text-sm text-stone-400">
        Questions? <Link to="/contact" className="underline">Contact us</Link>
      </p>
    </div>
  );
}

function Section({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-stone-200 p-6">
      <h2 className="font-serif text-2xl">{title}</h2>
      <p className="mt-3 leading-relaxed text-stone-600">{body}</p>
    </div>
  );
}