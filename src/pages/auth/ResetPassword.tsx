import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export function ResetPassword() {
  const nav = useNavigate();
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pass !== confirm) {
      setErr("Passwords do not match");
      return;
    }
    if (pass.length < 6) {
      setErr("Password must be at least 6 characters");
      return;
    }
    setDone(true);
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-md items-center px-6">
      <div className="w-full">
        <div className="text-center">
          <Link to="/" className="font-serif text-2xl text-amber-800">Aurelle</Link>
          <h1 className="mt-8 font-serif text-3xl">Set a new password</h1>
        </div>
        {done ? (
          <div className="mt-8 rounded-2xl bg-emerald-50 p-6 text-center text-sm text-emerald-800">
            <p className="font-medium">Password updated! 🎉</p>
            <Link to="/login" className="mt-3 inline-block font-medium text-amber-800 underline">Sign in</Link>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-8 space-y-4">
            {err && <p className="rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700">{err}</p>}
            <input type="password" required value={pass} onChange={(e) => setPass(e.target.value)} placeholder="New password" className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm" />
            <input type="password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Confirm password" className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm" />
            <button className="w-full rounded-full bg-stone-900 py-2.5 text-sm font-medium text-white">Update password</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default ResetPassword;