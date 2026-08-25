import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { useShopStore } from "../store/useShopStore";
import { db } from "../lib/db-store";
import type { User } from "../lib/types";
import { ProfileForm, PasswordForm } from "./account-profile";
import { WishlistView, CartView } from "./account-lists";
import { AIHistory, AppointmentsView, EnquiriesView } from "./account-records";

const TABS = ["overview", "profile", "password", "wishlist", "ai-history", "appointments", "enquiries", "cart"] as const;
type Tab = (typeof TABS)[number];

export default function Account() {
  const [params, setParams] = useSearchParams();
  const tab = (params.get("tab") as Tab) || "overview";
  const user = useAuthStore((s) => s.user);
  const nav = useNavigate();

  if (!user) {
    return (
      <div className="py-24 text-center">
        <p className="font-serif text-2xl">Please sign in first</p>
        <Link to="/login" className="mt-4 inline-block rounded-full bg-stone-900 px-6 py-2.5 text-sm text-white">Sign in</Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 md:grid-cols-[220px_1fr]">
      <aside className="space-y-1">
        <p className="mb-3 px-3 text-xs uppercase tracking-widest text-stone-400">My Account</p>
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setParams({ tab: t })}
            className={`w-full rounded-xl px-3 py-2 text-left text-sm capitalize ${
              tab === t ? "bg-stone-900 text-white" : "text-stone-600 hover:bg-stone-200"
            }`}
          >
            {t.replace("-", " ")}
          </button>
        ))}
        <SignOutButton />
      </aside>

      <section>
        {tab === "overview" && <Overview user={user} />}
        {tab === "profile" && <ProfileForm user={user} />}
        {tab === "password" && <PasswordForm />}
        {tab === "wishlist" && <WishlistView />}
        {tab === "ai-history" && <AIHistory />}
        {tab === "appointments" && <AppointmentsView user={user} />}
        {tab === "enquiries" && <EnquiriesView user={user} />}
        {tab === "cart" && <CartView />}
      </section>
    </div>
  );
}

function SignOutButton() {
  const logout = useAuthStore((s) => s.logout);
  const nav = useNavigate();
  return (
    <button
      onClick={() => {
        logout();
        nav("/");
      }}
      className="w-full rounded-xl px-3 py-2 text-left text-sm text-rose-700 hover:bg-rose-50"
    >
      Sign out
    </button>
  );
}

function Overview({ user }: { user: User }) {
  const aiCount = db.aiImages.filter((i) => i.userId === user.id).length;
  const appointments = db.appointments.filter((a) => a.userId === user.id);
  const enquiries = db.enquiries.filter((e) => e.userId === user.id);
  return (
    <div>
      <h1 className="font-serif text-3xl">Hi, {user.name.split(" ")[0]} 👋</h1>
      <p className="mt-1 text-sm text-stone-500">Here’s your Aurelle summary.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Wishlist" value={`${useShopStore.getState().wishlist.length}`} />
        <Stat label="AI Looks" value={`${aiCount}`} />
        <Stat label="Appointments" value={`${appointments.length}`} />
        <Stat label="Enquiries" value={`${enquiries.length}`} />
      </div>
      <div className="mt-8 rounded-2xl border border-stone-200 p-6">
        <p className="text-xs uppercase tracking-widest text-stone-400">Quick links</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to="/shop" className="rounded-full bg-stone-900 px-5 py-2 text-sm text-white">Browse shop</Link>
          <Link to="/appointment" className="rounded-full border border-stone-300 px-5 py-2 text-sm">Book appointment</Link>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5">
      <p className="text-2xl font-serif">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-widest text-stone-400">{label}</p>
    </div>
  );
}