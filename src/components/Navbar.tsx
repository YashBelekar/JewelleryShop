import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useShopStore } from "../store/useShopStore";
import { useAuthStore } from "../store/useAuthStore";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/blog", label: "Journal" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const cartCount = useShopStore((s) => s.cart.reduce((n, i) => n + i.qty, 0));
  const wishCount = useShopStore((s) => s.wishlist.length);
  const user = useAuthStore((s) => s.user);

  const goSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/shop?q=${encodeURIComponent(q)}`);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-[#faf6f0]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
        <Link to="/" className="font-serif text-2xl tracking-wide">
          <span className="text-amber-800">Aurelle</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => `text-sm ${isActive ? "font-medium text-amber-800" : "text-stone-700 hover:text-amber-800"}`}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <form onSubmit={goSearch} className="hidden md:block">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search…"
              className="w-36 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm focus:w-52 transition-all"
            />
          </form>
          <Link to="/account" className="relative text-sm" aria-label="Account">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
            </svg>
          </Link>
          <Link to="/account?tab=wishlist" className="relative" aria-label="Wishlist">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z" />
            </svg>
            {wishCount > 0 && <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[10px] text-white">{wishCount}</span>}
          </Link>
          <Link to="/account?tab=cart" className="relative" aria-label="Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 7h12l1 13H5L6 7z" /><path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
            {cartCount > 0 && <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-amber-800 text-[10px] text-white">{cartCount}</span>}
          </Link>
          <button className="lg:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {mobileOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-stone-200 bg-[#faf6f0] px-4 py-3 lg:hidden">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} onClick={() => setMobileOpen(false)} className="block py-2 text-sm">
              {l.label}
            </NavLink>
          ))}
          {!user && (
            <div className="mt-2 flex gap-2">
              <Link to="/login" className="flex-1 rounded-full border border-stone-300 py-2 text-center text-sm">Sign in</Link>
              <Link to="/register" className="flex-1 rounded-full bg-stone-900 py-2 text-center text-sm text-white">Join Us</Link>
            </div>
          )}
        </nav>
      )}
    </header>
  );
}