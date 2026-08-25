import { create } from "zustand";
import type { Product, AIImage } from "../lib/types";
import { getProduct } from "../lib/persistence";

interface CartItem {
  product: Product;
  qty: number;
}

interface ShopState {
  wishlist: string[]; // product ids
  cart: CartItem[];
  aiHistory: AIImage[];
  toggleWishlist: (productId: string) => void;
  addToCart: (productId: string, qty?: number) => void;
  updateQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  addAIResult: (img: AIImage) => void;
  removeAIResult: (id: string) => void;
  clearAIHistory: () => void;
}

const CART_KEY = "aurelle_cart_v1";

function persistedCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : { cart: [], wishlist: [], aiHistory: [] };
  } catch {
    return { cart: [], wishlist: [], aiHistory: [] };
  }
}

const initial = persistedCart();

export const useShopStore = create<ShopState>((set, get) => ({
  ...initial,
  toggleWishlist: (productId) => {
    const exists = get().wishlist.some((i) => i === productId);
    set({
      wishlist: exists
        ? get().wishlist.filter((id) => id !== productId)
        : [...get().wishlist, productId],
    });
    persist(get());
  },
  addToCart: (productId, qty = 1) => {
    const p = getProduct(productId);
    if (!p) return;
    const existing = get().cart.find((i) => i.product.id === productId);
    if (existing) {
      set({
        cart: get().cart.map((i) =>
          i.product.id === productId ? { ...i, qty: i.qty + qty } : i
        ),
      });
      return;
    }
    set({ cart: [...get().cart, { product: p, qty }] });
    persist(get());
  },
  updateQty: (productId, qty) => {
    if (qty < 1) return;
    set({
      cart: get().cart.map((i) => (i.product.id === productId ? { ...i, qty } : i)),
    });
    persist(get());
  },
  removeFromCart: (productId) => {
    set({ cart: get().cart.filter((i) => i.product.id !== productId) });
    persist(get());
  },
  clearCart: () => {
    set({ cart: [] });
    persist(get());
  },
  addAIResult: (img) => set({ aiHistory: [img, ...get().aiHistory] }),
  removeAIResult: (id) => set({ aiHistory: get().aiHistory.filter((i) => i.id !== id) }),
  clearAIHistory: () => set({ aiHistory: [] }),
}));

function persist(s: ShopState) {
  localStorage.setItem(CART_KEY, JSON.stringify(s));
}