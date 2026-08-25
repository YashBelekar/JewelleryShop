import { Link } from "react-router-dom";
import { db } from "../lib/db-store";

export default function About() {
  const settings = db.settings;
  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-amber-800">Our Story</p>
          <h1 className="mt-3 font-serif text-5xl">About Aurelle</h1>
          <p className="mt-6 leading-relaxed text-stone-600">{settings.aboutUs}</p>
          <div className="mt-8 grid grid-cols-3 gap-6">
            <Metric value="1998" label="Founded" />
            <Metric value="25k+" label="Happy Customers" />
            <Metric value="40+" label="Master Artisans" />
          </div>
        </div>
        <img src="/images/hero/atelier.jpg" alt="The Aurelle atelier" className="aspect-square w-full rounded-3xl object-cover" />
      </div>

      <div className="mt-20 grid gap-8 md:grid-cols-3">
        <ValueCard title="Ethically Sourced" text="Every stone is traceable and conflict-free." />
        <ValueCard title="Handcrafted in India" text="Made by master artisans with 100+ years of combined craft." />
        <ValueCard title="Designed to Last" text="Hallmarked gold and lifetime polish service." />
      </div>

      <div className="mt-20 rounded-3xl bg-stone-900 p-10 text-center text-white">
        <h2 className="font-serif text-3xl">Want to see our pieces in person?</h2>
        <p className="mt-2 text-stone-300">Book a private consultation at our boutique.</p>
        <Link to="/appointment" className="mt-6 inline-block rounded-full bg-amber-800 px-8 py-3 text-sm font-medium">Book an appointment</Link>
      </div>
    </div>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-serif text-3xl text-amber-800">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-wider text-stone-400">{label}</p>
    </div>
  );
}

function ValueCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-stone-200 p-6">
      <p className="font-serif text-xl">{title}</p>
      <p className="mt-2 text-sm leading-relaxed text-stone-500">{text}</p>
    </div>
  );
}