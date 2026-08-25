import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore";

export default function AdminLogin() {
  const nav = useNavigate();
  const user = useAuthStore((s) => s.user);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  if (user && user.role === "admin") {
    nav("/admin", { replace: true });
    return null;
  }

  const tryAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() === "admin@aurellejewels.in" && pass === "admin123") {
      nav("/admin", { replace: true });
    } else {
      setErr("Invalid admin credentials. Use admin@aurellejewels.in / admin123");
    }
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6">
      <p className="text-xs uppercase tracking-[0.3em] text-amber-800">Aurelle Admin</p>
      <h1 className="mt-2 font-serif text-4xl">Admin Sign in</h1>
      <p className="mt-2 text-sm text-stone-500">Manage your boutique from the central dashboard.</p>
      <form onSubmit={tryAdmin} className="mt-8 space-y-4">
        {err && <p className="rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700">{err}</p>}
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="Admin email" className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm" />
        <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} required placeholder="Password" className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm" />
        <button className="w-full rounded-full bg-stone-900 py-3 text-sm font-medium text-white">Sign in to Admin</button>
      </form>
    </div>
  );
}