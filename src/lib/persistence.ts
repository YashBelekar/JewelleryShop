// Read helpers over the shared in-memory DB.
import type { DBShape } from "./db";
import { db, saveDB } from "./db-store";
import type { Product, Category, Collection, User, Order, Enquiry, Appointment, Banner, BlogPost, FAQ, Coupon, Review, AIImage } from "./types";

export { saveDB };
export function getDB(): DBShape {
  return db;
}
export function getProducts(): Product[] {
  return db.products;
}
export function getProduct(id: string): Product | undefined {
  return db.products.find((p) => p.id === id);
}
export function getCategories(): Category[] {
  return db.categories;
}
export function getCollections(): Collection[] {
  return db.collections;
}
export function getUsers(): User[] {
  return db.users;
}
export function getOrders(): Order[] {
  return db.orders;
}
export function getEnquiries(): Enquiry[] {
  return db.enquiries;
}
export function getAppointments(): Appointment[] {
  return db.appointments;
}
export function getBanners(): Banner[] {
  return db.banners;
}
export function getBlogs(): BlogPost[] {
  return db.blogs;
}
export function getFAQs(): FAQ[] {
  return db.faqs;
}
export function getCoupons(): Coupon[] {
  return db.coupons;
}
export function getReviews(): Review[] {
  return db.reviews;
}
export function getAIImages(): AIImage[] {
  return db.aiImages;
}