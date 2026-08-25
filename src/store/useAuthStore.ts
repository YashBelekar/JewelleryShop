import { create } from "zustand";
import type { User } from "../lib/types";
import { getCurrentUser, login as apiLogin, register as apiRegister, logout as apiLogout } from "../lib/api";

interface AuthState {
  user: User | null;
  token: string | null;
  hydrate: () => void;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  setUser: (u: User | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: getCurrentUser(),
  token: localStorage.getItem("aurelle_token"),
  hydrate: () => set({ user: getCurrentUser() }),
  login: async (email, password) => {
    const res = await apiLogin(email, password);
    localStorage.setItem("aurelle_token", res.token);
    set({ user: res.user, token: res.token });
  },
  register: async (name, email, password) => {
    const res = await apiRegister(name, email, password);
    localStorage.setItem("aurelle_token", res.token);
    set({ user: res.user, token: res.token });
  },
  logout: () => {
    apiLogout();
    localStorage.removeItem("aurelle_token");
    set({ user: null, token: null });
  },
  setUser: (u) => set({ user: u }),
}));