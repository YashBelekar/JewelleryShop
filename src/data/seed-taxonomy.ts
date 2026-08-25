import type { Category, Collection } from "../lib/types";

export const SEED_CATEGORIES: Category[] = [
  { id: "rings", name: "Rings", image: "/images/categories/rings.jpg", description: "Solitaire, halo and statement rings" },
  { id: "necklaces", name: "Necklaces", image: "/images/categories/necklaces.jpg", description: "Chokers, pendants and layers" },
  { id: "earrings", name: "Earrings", image: "/images/categories/earrings.jpg", description: "Drops, studs and hoops" },
  { id: "bracelets", name: "Bracelets", image: "/images/categories/bracelets.jpg", description: "Kadas, bangles and chains" },
];

export const SEED_COLLECTIONS: Collection[] = [
  { id: "best-sellers", name: "Best Sellers", tagline: "Loved by thousands", image: "/images/products/sapphire-halo-ring.png", description: "Our most adored pieces." },
  { id: "new-arrivals", name: "New Arrivals", tagline: "Just landed", image: "/images/products/celestial-pearl-choker.png", description: "Fresh from the atelier." },
  { id: "bridal", name: "Bridal Edit", tagline: "For your forever day", image: "/images/products/emerald-cascade-earrings.png", description: "Heirloom-worthy bridal jewellery." },
  { id: "everyday", name: "Everyday Luxe", tagline: "Signatures for daily wear", image: "/images/products/gold-chain-bracelet.png", description: "Understated pieces for every day." },
];