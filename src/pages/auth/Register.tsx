import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore";

export function Register() {
  const nav = useNavigate();
  const register = useAuthStore((s) => s.register);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    if (pass.length < 6) {
      setErr("Password must be at least 6 characters");
      setBusy(false);
      return;
    }
    try {
      await register(name.trim(), email.trim(), pass);
      nav("/verify-email");
    } catch (ex: any) {
      setErr(ex.message ?? "Registration failed");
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
          <p className="mt-1 text-xs uppercase tracking-[0.3em] text-stone-400">Join the circle</p>
        </div>

        <h1 className="mt-8 text-center font-serif text-3xl">Create your account</h1>
        <p className="mt-2 text-center text-sm text-stone-500">Save favourites, book appointments &amp; use AI try-on</p>

        <form onSubmit={submit} className="mt-8 space-y-4">
          {err && <p className="rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700">{err}</p>}
          <div>
            <label className="text-xs font-medium uppercase tracking-widest text-stone-400">Full name</label>
            <input required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm" placeholder="Ananya Sharma" />
          </div>
          <div>
            <label className="text-xs font-medium uppercase tracking-widest text-stone-400">Email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm" placeholder="you@example.com" />
          </div>
          <div>
            <label className="text-xs font-medium uppercase tracking-widest text-stone-400">Password</label>
            <input type="password" required value={pass} onChange={(e) => setPass(e.target.value)} className="mt-1 w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm" placeholder="Min. 6 characters" />
          </div>
          <div className="flex gap-3 pt-2">
            <button disabled={busy} className="flex-1 rounded-full bg-stone-900 py-2.5 text-sm font-medium text-white disabled:opacity-40">
              {busy ? "Creating…" : "Create account"}
            </button>
          </div>
          <p className="mt-4 text-center text-sm text-stone-500">
            Already have an account? <Link to="/login" className="text-amber-800 hover:underline">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;