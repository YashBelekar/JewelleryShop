import type { SiteSettings } from "../lib/types";

export const SITE_SETTINGS: SiteSettings = {
  siteName: "Aurelle",
  tagline: "Timeless Jewels, Modern Soul",
  email: "hello@aurellejewels.in",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  address: "12 Rose Gold Road, Kala Ghoda, Mumbai 400001",
  hours: "Mon–Sat: 10:30 AM – 8:30 PM, Sun: 12:00 PM – 6:00 PM",
  instagram: "https://instagram.com/aurellejewels",
  facebook: "https://facebook.com/aurellejewels",
  twitter: "https://x.com/aurelle_jewels",
  youtube: "https://youtube.com/@aurellejewels",
  aboutUs: "Aurelle was born in Mumbai with a simple belief: jewellery should be lived in, not locked away. Every piece is handcrafted by our master artisans using ethically sourced stones and recycled metals — marrying traditional Indian craft with a contemporary design language.",
  contactInfo: "Visit our boutique at Kala Ghoda or email hello@aurellejewels.in. We reply within 24 hours.",
  privacyPolicy: "We respect your privacy. We collect only what’s needed to process your order, wishlist and appointments. Payment details are never stored.",
  termsConditions: "All prices are inclusive of taxes. Made-to-order pieces take 2–3 weeks. Custom pieces are non-returnable.",
  shippingInfo: "We ship across India with free insured shipping above ₹15,000. Standard delivery is 3–5 business days.",
};

export const STATIC_NAV_LINKS = [
  { label: "Home", path: "/", key: "home" },
 { label: "Shop", path: "/shop", key: "shop" },
];