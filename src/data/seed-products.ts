import type { Product } from "../lib/types";

type Row = [string, string, string, number, string, string[], Record<string, unknown>];

const ROWS: Row[] = [
  ["p1", "Baroque Pearl Bracelet", "baroque-pearl-bracelet", 18500, "bracelets", ["/images/products/baroque-pearl-bracelet.png"], { description: "Hand-strung baroque pearls finished with an antique gold clasp.", collection: "best-sellers", materials: ["baroque pearls", "gold"], gemstones: ["pearl"], stock: 12, rating: 4.9, reviewsCount: 132, bestSeller: true, weight: "12.4 g" }],
  ["p2", "Celestial Pearl Choker", "celestial-pearl-choker", 22000, "necklaces", ["/images/products/celestial-pearl-choker.png"], { description: "A celestial pearl choker with a delicate gold chain.", collection: "new-arrivals", materials: ["freshwater pearls", "gold"], gemstones: ["pearl"], stock: 8, rating: 4.8, reviewsCount: 86, newArrival: true }],
  ["p3", "Infinity Gold Ring", "infinity-gold-ring", 15000, "rings", ["/images/products/infinity-gold-ring.png"], { collection: "everyday", stock: 14, rating: 4.6, reviewsCount: 41 }],
  ["p4", "Layered Diamond Necklace", "layered-diamond-necklace", 68000, "necklaces", ["/images/products/layered-diamond-necklace.png"], { description: "Two layers of brilliant diamonds on a fine chain.", collection: "bridal", materials: ["diamonds", "gold"], gemstones: ["diamond"], stock: 4, rating: 5.0, reviewsCount: 27, featured: true }],
  ["p5", "Opal Teardrop Pendant", "opal-teardrop-pendant", 26500, "necklaces", ["/images/products/opal-teardrop-pendant.png"], { description: "A fire opal teardrop wrapped in a gold frame.", collection: "new-arrivals", materials: ["opal", "gold"], gemstones: ["opal"], stock: 9, rating: 4.7, reviewsCount: 58, newArrival: true }],
  ["p6", "Ruby Solitaire Pendant", "ruby-solitaire-pendant", 21000, "necklaces", ["/images/products/ruby-solitaire-pendant.png"], { description: "A single ruby solitaire on a delicate gold thread.", collection: "everyday", materials: ["ruby", "gold"], gemstones: ["ruby"], stock: 16, rating: 4.8, reviewsCount: 73 }],
  ["p7", "Moonstone Drop Pendant", "moonstone-drop-pendant", 11800, "necklaces", ["/images/products/moonstone-drop-pendant.png"], { description: "Luminous moonstone drop with a sterling silver catch.", collection: "everyday", materials: ["moonstone", "sterling silver"], gemstones: ["moonstone"], stock: 22, rating: 4.7, reviewsCount: 94 }],
  ["p8", "Sapphire Halo Ring", "sapphire-halo-ring", 45000, "rings", ["/images/products/sapphire-halo-ring.png"], { description: "Centre sapphire with a halo of white stones.", collection: "best-sellers", materials: ["sapphire", "gold"], gemstones: ["sapphire"], stock: 5, rating: 4.9, reviewsCount: 64, bestSeller: true }],
];

export const SEED_PRODUCTS_A: Product[] = ROWS.map((r) => {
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