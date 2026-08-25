import { Link } from "react-router-dom";
import { db } from "../lib/db-store";

export function Footer() {
  const s = db.settings;
  return (
    <footer className="mt-auto border-t border-stone-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-2xl text-amber-800">Aurelle</p>
          <p className="mt-3 text-sm leading-relaxed text-stone-500">{s.tagline}</p>
          <div className="mt-4 flex gap-3">
            {[
              ["Instagram", s.instagram],
              ["Facebook", s.facebook],
              ["X", s.twitter],
              ["YouTube", s.youtube],
            ].map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="text-sm text-stone-500 hover:text-amber-800">
                {label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-stone-400">Shop</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/shop" className="hover:text-amber-800">All Jewellery</Link></li>
            <li><Link to="/shop?category=rings" className="hover:text-amber-800">Rings</Link></li>
            <li><Link to="/shop?category=necklaces" className="hover:text-amber-800">Necklaces</Link></li>
            <li><Link to="/shop?category=earrings" className="hover:text-amber-800">Earrings</Link></li>
            <li><Link to="/shop?category=bracelets" className="hover:text-amber-800">Bracelets</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-stone-400">Company</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-amber-800">About Us</Link></li>
            <li><Link to="/gallery" className="hover:text-amber-800">Gallery</Link></li>
            <li><Link to="/blog" className="hover:text-amber-800">Journal</Link></li>
            <li><Link to="/contact" className="hover:text-amber-800">Contact</Link></li>
            <li><Link to="/appointment" className="hover:text-amber-800">Book Appointment</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-stone-400">Visit Us</p>
          <ul className="mt-4 space-y-2 text-sm text-stone-500">
            <li>{s.address}</li>
            <li>{s.hours}</li>
            <li>
              <a href={`tel:${s.phone}`} className="hover:text-amber-800">{s.phone}</a>
            </li>
            <li>
              <a href={`mailto:${s.email}`} className="hover:text-amber-800">{s.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-100 py-5 text-center text-xs text-stone-400">
        © {new Date().getFullYear()} Aurelle Jewellery · Crafted with care in India
      </div>
    </footer>
  );
}