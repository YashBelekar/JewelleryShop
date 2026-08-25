import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#faf6f0]">
      <div className="text-center">
        <p className="font-serif text-7xl text-amber-800">404</p>
        <p className="mt-4 font-serif text-2xl">This page has moved on.</p>
        <Link to="/" className="mt-6 inline-block rounded-full bg-stone-900 px-7 py-3 text-sm font-medium text-white">
          Back to Home
        </Link>
      </div>
    </div>
  );
}