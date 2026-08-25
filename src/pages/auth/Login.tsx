import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore";

export default function Login() {
  const nav = useNavigate();
  const login = useAuthStore((s) => s.login);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    try {
      await login(email.trim(), pass);
      nav("/account");
    } catch (ex: any) {
      setErr(ex.message ?? "Sign in failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-md items-center px-6">
      <div className="w-full">
        <div className="text-center">
          <Link to="/" className="font-serif text-2xl text-amber-800">
            Aurelle
          </Link>
          <p className="mt-1 text-xs uppercase tracking-[0.3em] text-stone-400">Fine Jewels</p>
        </div>

        <h1 className="mt-8 text-center font-serif text-3xl">Welcome back</h1>
        <p className="mt-2 text-center text-sm text-stone-500">Sign in to your account</p>

        <form onSubmit={submit} className="mt-8 space-y-4">
          {/* email */}
          {err && <p className="rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700">{err}</p>}
          <div>
            <label className="text-xs font-medium uppercase tracking-widest text-stone-400">Email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm" placeholder="you@example.com" />
          </div>
          <div>
            <label className="text-xs font-medium uppercase tracking-widest text-stone-400">Password</label>
            <input type="password" required value={pass} onChange={(e) => setPass(e.target.value)} className="mt-1 w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm" placeholder="••••••••" />
          </div>
          <div className="flex gap-3 pt-2">
            <button disabled={busy} className="flex-1 rounded-full bg-stone-900 py-2.5 text-sm font-medium text-white disabled:opacity-40">
              {busy ? "Signing in…" : "Sign in"}
            </button>
          </div>
          <p className="mt-4 text-center text-sm text-stone-500">
            New to Aurelle?{" "}
            <Link to="/register" className="text-amber-800 hover:underline">Create an account</Link>
          </p>
          <p className="mt-1 text-center text-sm text-stone-500">
            <Link to="/forgot-password" className="text-stone-400 hover:underline">Forgot password?</Link>
          </p>
        </form>
      </div>
    </div>
  );
}