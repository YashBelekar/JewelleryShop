import type { Product } from "../lib/types";

type Row = [string, string, string, number, string, string[], Record<string, unknown>];

const ROWS2: Row[] = [
  ["p9", "Vintage Cocktail Ring", "vintage-cocktail-ring", 14500, "rings", ["/images/products/vintage-cocktail-ring.png"], { description: "A vintage-inspired cocktail ring in silver and glass stones.", collection: "bridal", stock: 11, rating: 4.6, reviewsCount: 47, metal: "Sterling Silver" }],
  ["p10", "Alexandrite Cocktail Ring", "alexandrite-cocktail-ring", 19500, "rings", ["/images/products/alexandrite-cocktail-ring.png"], { description: "A colour-shifting alexandrite cocktail ring.", collection: "best-sellers", materials: ["alexandrite", "silver"], gemstones: ["alexandrite"], stock: 7, rating: 4.8, reviewsCount: 33, bestSeller: true }],
  ["p11", "Emerald Cascade Earrings", "emerald-cascade-earrings", 28000, "earrings", ["/images/products/emerald-cascade-earrings.png"], { description: "Emerald drops that cascade from a gold hook.", collection: "bridal", materials: ["emerald", "gold"], gemstones: ["emerald"], stock: 7, rating: 4.9, reviewsCount: 55, featured: true }],
  ["p12", "Tourmaline Drop Earrings", "tourmaline-drop-earrings", 17200, "earrings", ["/images/products/tourmaline-drop-earrings.png"], { description: "Watermelon tourmaline drops in gold settings.", collection: "new-arrivals", materials: ["tourmaline", "gold"], gemstones: ["tourmaline"], stock: 13, rating: 4.7, reviewsCount: 48, newArrival: true }],
  ["p13", "Gold Chain Bracelet", "gold-chain-bracelet", 16500, "bracelets", ["/images/products/gold-chain-bracelet.png"], { collection: "everyday", stock: 20, rating: 4.6, reviewsCount: 62 }],
  ["p14", "Filigree Gold Kada", "filigree-gold-kada", 32000, "bracelets", ["/images/products/filigree-gold-kada.png"], { description: "Handcrafted filigree gold kada with intricate detailing.", collection: "bridal", materials: ["22k gold"], stock: 5, rating: 4.9, reviewsCount: 29, featured: true, metal: "22k Gold" }],
  ["p15", "Bridal Diamond Choker", "bridal-diamond-choker", 92000, "necklaces", ["/images/products/bridal-diamond-choker.png"], { description: "A show-stopping diamond choker for the forever day.", collection: "bridal", materials: ["diamonds", "gold"], gemstones: ["diamond"], stock: 2, rating: 5.0, reviewsCount: 19, featured: true }],
  ["p16", "Moonstone Pendant", "moonstone-pendant", 9900, "necklaces", ["/images/products/moonstone-pendant.png"], { description: "A softly luminescent moonstone pendant.", collection: "new-arrivals", materials: ["moonstone", "silver"], gemstones: ["moonstone"], stock: 18, rating: 4.5, reviewsCount: 39, newArrival: true }],
];

export const SEED_PRODUCTS_B: Product[] = ROWS2.map((r) => {
  const [id, name, slug, price, category, images, x] = r;
  return {
    id,
    name,
    slug,
    price,
    category,
    images,
    mrp: (x.mrp as number) ?? Math.round(price * 1.24),
    description: (x.description as string) ?? "Handcrafted fine jewellery finished by our master artisans.",
    collection: (x.collection as string) ?? "everyday",
    materials: (x.materials as string[]) ?? ["18k gold"],
    gemstones: (x.gemstones as string[]) ?? ["n/a"],
    stock: (x.stock as number) ?? 10,
    rating: (x.rating as number) ?? 4.8,
    reviewsCount: (x.reviewsCount as number) ?? 0,
    bestSeller: (x.bestSeller as boolean) ?? false,
    newArrival: (x.newArrival as boolean) ?? false,
    featured: (x.featured as boolean) ?? false,
    sku: (x.sku as string) ?? id.toUpperCase(),
    metal: (x.metal as string) ?? "18k Gold",
    weight: (x.weight as string) ?? "6.0 g",
    status: "active" as const,
    createdAt: (x.createdAt as string) ?? "2026-08-01",
  };
});