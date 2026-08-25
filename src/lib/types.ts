export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  mrp: number;
  category: string;
  collection: string;
  images: string[];
  materials: string[];
  gemstones: string[];
  stock: number;
  rating: number;
  reviewsCount: number;
  bestSeller?: boolean;
  newArrival?: boolean;
  featured?: boolean;
  sku: string;
  metal: string;
  weight: string;
  status: "active" | "inactive";
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  description: string;
}

export interface Collection {
  id: string;
  name: string;
  tagline: string;
  image: string;
  description: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "user" | "admin";
  password: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  avatar?: string;
  blocked?: boolean;
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  status: "pending" | "approved" | "rejected";
  featured?: boolean;
  createdAt: string;
}

export interface AIImage {
  id: string;
  userId: string;
  productId: string;
  productName: string;
  productImage: string;
  resultUrl: string;
  createdAt: string;
}

export interface Appointment {
  id: string;
  userId: string;
  userName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  store: string;
  notes: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  createdAt: string;
}

export interface Enquiry {
  id: string;
  userId: string;
  userName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: "new" | "read" | "resolved";
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  qty: number;
}

export interface Order {
  id: string;
  userId: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  paymentStatus: "pending" | "paid" | "refunded";
  deliveryStatus: "processing" | "shipped" | "out_for_delivery" | "delivered" | "cancelled";
  paymentMethod: string;
  couponCode?: string;
  createdAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  type: "percent" | "fixed";
  value: number;
  minOrder: number;
  maxDiscount?: number;
  active: boolean;
  expiresAt: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  link: string;
  placement: "homepage" | "promotional" | "festival";
  active: boolean;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  category: string;
  published: boolean;
  createdAt: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  hours: string;
  facebook: string;
  instagram: string;
  twitter: string;
  youtube: string;
  aboutUs: string;
  contactInfo: string;
  privacyPolicy: string;
  termsConditions: string;
  shippingInfo: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: "success" | "error" | "info";
}