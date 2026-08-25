import { db, saveDB } from "../../lib/db-store";
import type { SiteSettings } from "../../lib/types";
import { BlogSection, FaqSection, EnquirySection } from "./admin-cms-more";

export default function AdminCMS() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <p className="text-xs uppercase tracking-[0.3em] text-amber-800">Content</p>
      <h1 className="mt-1 font-serif text-4xl">CMS &amp; Website Settings</h1>

      <div className="mt-8 space-y-10">
        <SettingsSection />
        <BannerSection />
        <BlogSection />
        <FaqSection />
        <EnquirySection />
      </div>
    </div>
  );
}

function SettingsSection() {
  const s = db.settings;
  const fields: { key: keyof SiteSettings; label: string }[] = [
    { key: "siteName", label: "Site name" },
    { key: "tagline", label: "Tagline" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { key: "address", label: "Address" },
    { key: "hours", label: "Opening hours" },
    { key: "instagram", label: "Instagram URL" },
    { key: "facebook", label: "Facebook URL" },
  ];

  const save = (key: keyof SiteSettings, value: string) => {
    (s as unknown as Record<string, unknown>)[key] = value;
    saveDB();
  };

  return (
    <section>
      <h2 className="font-serif text-2xl">Website settings</h2>
      <p className="text-sm text-stone-500">These values power the navbar, footer and contact page.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <label key={f.key} className="text-xs uppercase tracking-wider text-stone-400">
            {f.label}
            <input
              defaultValue={String(s[f.key])}
              onBlur={(e) => save(f.key, e.target.value)}
              className="mt-1 w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm"
            />
          </label>
        ))}
        <label className="text-xs uppercase tracking-wider text-stone-400 sm:col-span-2">
          About us copy
          <textarea
            defaultValue={s.aboutUs}
            rows={3}
            onBlur={(e) => save("aboutUs", e.target.value)}
            className="mt-1 w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm"
          />
        </label>
      </div>
    </section>
  );
}

function BannerSection() {
  const toggle = (id: string) => {
    const b = db.banners.find((x) => x.id === id);
    if (!b) return;
    b.active = !b.active;
    saveDB();
  };
  return (
    <section>
      <h2 className="font-serif text-2xl">Banners &amp; offers</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {db.banners.map((b) => (
          <div key={b.id} className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
            <img src={b.image} alt={b.title} className="aspect-video w-full object-cover" />
            <div className="flex items-center justify-between p-4">
              <div>
                <p className="font-medium">{b.title}</p>
                <p className="text-xs capitalize text-stone-400">{b.placement} · {b.subtitle}</p>
              </div>
              <button
                onClick={() => toggle(b.id)}
                className={`rounded-full px-3 py-1 text-xs ${b.active ? "bg-emerald-50 text-emerald-700" : "bg-stone-100 text-stone-500"}`}
              >
                {b.active ? "Active" : "Hidden"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}