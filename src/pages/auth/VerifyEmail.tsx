import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export function VerifyEmail() {
  const nav = useNavigate();
  const [code, setCode] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim().length < 4) return;
    nav("/account");
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-md items-center px-6">
      <div className="w-full">
        <div className="text-center">
          <Link to="/" className="font-serif text-2xl text-amber-800">Aurelle</Link>
          <h1 className="mt-8 font-serif text-3xl">Verify your email</h1>
          <p className="mt-2 text-sm text-stone-500">We sent a one-time code to your inbox.</p>
        </div>
        <form onSubmit={submit} className="mt-8 space-y-4">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter 6-digit code"
            className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-center text-lg tracking-[0.5em]"
          />
          <button className="w-full rounded-full bg-stone-900 py-2.5 text-sm font-medium text-white">Verify &amp; continue</button>
          <p className="text-center text-sm text-stone-500">
            Didn’t receive it? <span className="cursor-pointer text-amber-800 hover:underline">Resend code</span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default VerifyEmail;