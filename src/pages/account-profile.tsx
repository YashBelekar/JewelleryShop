import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { changePassword, updateUser } from "../lib/api";
import type { User } from "../lib/types";

export function ProfileForm({ user }: { user: User }) {
  const setUser = useAuthStore((s) => s.setUser);
  const [form, setForm] = useState({
    name: user.name,
    phone: user.phone ?? "",
    address: user.address ?? "",
    city: user.city ?? "",
    state: user.state ?? "",
    zip: user.zip ?? "",
  });
  const [saved, setSaved] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = updateUser(form);
    if (updated) setUser(updated);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <form onSubmit={submit} className="max-w-xl space-y-4">
      <h1 className="font-serif text-3xl">My Profile</h1>
      <Field label="Full name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
      <Field label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
      <Field label="Address" value={form.address} onChange={(v) => setForm({ ...form, address: v })} />
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="City" value={form.city} onChange={(v) => setForm({ ...form, city: v })} />
        <Field label="State" value={form.state} onChange={(v) => setForm({ ...form, state: v })} />
        <Field label="PIN" value={form.zip} onChange={(v) => setForm({ ...form, zip: v })} />
      </div>
      <div className="flex items-center gap-4">
        <button className="rounded-full bg-stone-900 px-6 py-2.5 text-sm text-white">Save changes</button>
        {saved && <span className="text-sm text-emerald-700">Saved</span>}
      </div>
    </form>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="text-xs font-medium uppercase tracking-widest text-stone-400">{label}</label>
      <input value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm" />
    </div>
  );
}

export function PasswordForm() {
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      changePassword(oldPass, newPass);
      setMsg({ ok: true, text: "Password updated" });
      setOldPass("");
      setNewPass("");
    } catch (ex: any) {
      setMsg({ ok: false, text: ex.message });
    }
  };

  return (
    <form onSubmit={submit} className="max-w-md space-y-4">
      <h1 className="font-serif text-3xl">Change Password</h1>
      <Field label="Current password" value={oldPass} onChange={setOldPass} />
      <Field label="New password" value={newPass} onChange={setNewPass} />
      {msg && <p className={`text-sm ${msg.ok ? "text-emerald-700" : "text-rose-700"}`}>{msg.text}</p>}
      <button className="rounded-full bg-stone-900 px-6 py-2.5 text-sm text-white">Update password</button>
    </form>
  );
}