# Aurelle — AI Jewellery Shop Website (Integrated Project)

A complete, fully functional jewellery-shop web application built by **integrating all 10 team modules** into one cohesive product, as specified in the SRS ("AI Jewellery Shop Website with AI Virtual Try-On System") and the Week 2 module assignment.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173

Production build:

```bash
npm run build
npm run preview
```

## Demo accounts

| Role   | Email                      | Password    |
| ------ | -------------------------- | ----------- |
| Admin  | admin@aurellejewels.in     | admin123 *(admin panel sign-in)* |
| User   | ananya@example.com         | User@123    |

You can also register a brand-new customer account (Register → Verify → Sign in).

## Modules integrated

| # | Module (per assignment) | Where it lives now |
| - | ----------------------- | ------------------ |
| 1 | Authentication (Login, Register, Forgot/Reset Password, Email Verification) | `src/pages/auth/*`, `src/store/useAuthStore.ts`, `src/lib/api.ts` |
| 2 | Home page (Navbar, Hero, Categories, Collections, Best Sellers, New Arrivals, Why Choose Us, Testimonials, FAQs, Newsletter, Footer) | `src/pages/Home.tsx`, `src/components/LowerHomeSections.tsx`, `Navbar/Footer` |
| 3 | Shop / Product listing (grid, category & collection filters, search, sort, pagination, quick view, wishlist button) | `src/pages/Shop.tsx`, `ProductCard`, `QuickView` |
| 4 | Product details + AI Virtual Try-On (gallery, specs, related products, selfie upload, AI composite preview, download, history) | `src/pages/ProductDetails.tsx`, `src/components/TryOn.tsx` |
| 5 | User dashboard (overview, profile edit, change password, wishlist, saved AI images, AI history, appointments, enquiries, cart) | `src/pages/Account.tsx`, `account-*.tsx` |
| 6 | About, Gallery, Blog, Contact, Appointment booking (Google Maps + WhatsApp) | `src/pages/About|Gallery|Blog|BlogPost|Contact|Appointment.tsx` |
| 7 | Admin login, dashboard analytics, product CRUD (stock, variants, visibility) | `src/pages/admin/AdminDashboard.tsx`, `AdminProducts.tsx` |
| 8 | Customer management & AI records monitoring | `AdminCustomers.tsx`, `AdminAI.tsx` |
| 9 | Orders & sales management (payment/delivery status, revenue analytics) | `AdminOrders.tsx` |
| 10 | CMS & website settings (banners, blog publishing, FAQs, site settings) | `AdminCMS.tsx` |

Extra pages completing the storefront experience: Checkout, Order Success, Policies (privacy/terms/shipping/FAQ), 404.

## How data works

The app uses a **localStorage-backed database** (`src/lib/db.ts`, `db-store.ts`) seeded with products, categories, collections, users, banners, blogs, FAQs and coupons. Every action — auth, wishlist, cart, orders, enquiries, appointments, AI history, admin CRUD — persists across refreshes, so the whole flow works offline with zero backend setup. Swapping `persistence.ts` for real API calls (e.g. Supabase) later requires no UI changes.

## Tech stack

React 19 · Vite 7 · TypeScript · React Router 7 · Zustand · Tailwind CSS 4 · lucide-react

## AI Try-On note

The try-on engine (`TryOn.tsx`) composites the jewellery image over the uploaded selfie on a `<canvas>` and returns a downloadable JPEG — fully client-side, no external AI service required.
