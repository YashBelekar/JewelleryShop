// Compact localStorage-backed database used across the app.
import type {
  Product, Category, Collection, User, Order, Enquiry, Appointment,
  Banner, BlogPost, FAQ, SiteSettings, Coupon, Review, AIImage,
} from "./types";
import { SEED_USERS, SEED_PRODUCTS, SEED_CATEGORIES, SEED_COLLECTIONS, SITE_SETTINGS } from "../data/seed";

export interface DBShape {
  products: Product[];
  categories: Category[];
  collections: Collection[];
  users: User[];
  orders: Order[];
  enquiries: Enquiry[];
  appointments: Appointment[];
  banners: Banner[];
  blogs: BlogPost[];
  faqs: FAQ[];
  settings: SiteSettings;
  coupons: Coupon[];
  reviews: Review[];
  aiImages: AIImage[];
}

const KEY = "aurelle_db_v1";

export function seed(): DBShape {
  const banners: Banner[] = [
    { id: "b1", title: "The Bridal Edit", subtitle: "Handpicked pieces for your forever day", image: "/images/hero/hero-jewellery.jpg", link: "/shop", placement: "homepage", active: true },
    { id: "b2", title: "Festive Offer", subtitle: "Flat 20% off on bridal sets", image: "/images/hero/atelier.jpg", link: "/shop", placement: "festival", active: true },
  ];
  const blogs: BlogPost[] = [
    { id: "g1", slug: "choosing-the-perfect-engagement-ring", title: "How to Choose the Perfect Engagement Ring", excerpt: "A complete guide to cut, clarity, carat and colour.", content: "Start with the 4 Cs. Always consider the wearer's lifestyle.", image: "/images/products/sapphire-halo-ring.png", author: "Aurelle Atelier", category: "Buying Guide", published: true, createdAt: "2026-07-20" },
    { id: "g2", slug: "care-guide-for-gold-jewellery", title: "The Complete Care Guide for Gold Jewellery", excerpt: "Keep your gold looking new for generations.", content: "Clean gently with warm soapy water and store separately.", image: "/images/products/infinity-gold-ring.png", author: "Aurelle Atelier", category: "Care Guide", published: true, createdAt: "2026-07-28" },
  ];
  const faqs: FAQ[] = [
    { id: "f1", question: "Do you offer free shipping?", answer: "Yes, free insured shipping across India on orders above Rs. 15,000." },
    { id: "f2", question: "How long does delivery take?", answer: "Standard delivery is 3-5 business days." },
    { id: "f3", question: "What is the return policy?", answer: "Ready-made pieces can be exchanged within 7 days." },
    { id: "f4", question: "Are gemstones certified?", answer: "Yes, all stones come with independent certification." },
  ];
  const coupons: Coupon[] = [
    { id: "cp1", code: "WELCOME10", type: "percent", value: 10, minOrder: 5000, active: true, expiresAt: "2027-12-31" },
    { id: "cp2", code: "FESTIVE20", type: "percent", value: 20, minOrder: 20000, maxDiscount: 8000, active: true, expiresAt: "2026-09-30" },
  ];
  return {
    products: SEED_PRODUCTS,
    categories: SEED_CATEGORIES,
    collections: SEED_COLLECTIONS,
    users: SEED_USERS,
    orders: [],
    enquiries: [],
    appointments: [],
    banners,
    blogs,
    faqs,
    settings: SITE_SETTINGS,
    coupons,
    reviews: [],
    aiImages: [],
  };
}