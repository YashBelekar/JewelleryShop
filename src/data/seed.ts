export { SEED_USERS } from "./seed-users";
export { SEED_CATEGORIES, SEED_COLLECTIONS } from "./seed-taxonomy";
export { SITE_SETTINGS } from "./seed-catalog";
import { SEED_PRODUCTS_A } from "./seed-products";
import { SEED_PRODUCTS_B } from "./seed-products-more";
import type { Product } from "../lib/types";

export const SEED_PRODUCTS: Product[] = [...SEED_PRODUCTS_A, ...SEED_PRODUCTS_B];