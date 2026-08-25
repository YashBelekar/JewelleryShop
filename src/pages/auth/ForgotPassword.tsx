import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export function ForgotPassword() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-md items-center px-6">
      <div className="w-full">
        <div className="text-center">
          <Link to="/" className="font-serif text-2xl text-amber-800">Aurelle</Link>
          <h1 className="mt-8 font-serif text-3xl">Reset your password</h1>
          <p className="mt-2 text-sm text-stone-500">Enter your email and we’ll send a reset link.</p>
        </div>

        {done ? (
          <div className="mt-8 rounded-2xl bg-emerald-50 p-6 text-center text-sm text-emerald-800">
            <p className="font-medium">Reset link sent ✉️</p>
            <p className="mt-1">Check your inbox for instructions.</p>
            <Link to="/reset-password" className="mt-3 inline-block font-medium text-amber-800 underline">
              I have the code — reset now
            </Link>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-8 space-y-4">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm" />
            <button className="w-full rounded-full bg-stone-900 py-2.5 text-sm font-medium text-white">Send reset link</button>
            <p className="text-center text-sm text-stone-500">
              <Link to="/login" className="text-amber-800 hover:underline">Back to sign in</Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;