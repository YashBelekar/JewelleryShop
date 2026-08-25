// API facade. In production this maps to Supabase REST calls; here it
// operates on the local DB so the whole flow works offline and instantly.
import type { User } from "./types";
import { db, saveDB } from "./db-store";

const SESSION_KEY = "aurelle_session";

export function getCurrentUser(): User | null {
  const id = localStorage.getItem(SESSION_KEY);
  if (!id) return null;
  const u = db.users.find((x) => x.id === id);
  if (!u || u.blocked) return null;
  return u;
}

export async function login(email: string, password: string): Promise<{ user: User; token: string }> {
  await delay(400);
  const u = db.users.find((x) => x.email.toLowerCase() === email.toLowerCase());
  if (!u || u.password !== password) throw new Error("Invalid email or password");
  if (u.blocked) throw new Error("This account has been blocked.");
  localStorage.setItem(SESSION_KEY, u.id);
  return { user: u, token: "jwt-" + u.id };
}

export async function register(name: string, email: string, password: string): Promise<{ user: User; token: string }> {
  await delay(400);
  if (db.users.some((x) => x.email.toLowerCase() === email.toLowerCase())) {
    throw new Error("An account with this email already exists");
  }
  const u: User = {
    id: "u_" + Date.now(),
    name,
    email,
    phone: "",
    role: "user",
    password,
    createdAt: new Date().toISOString(),
  };
  db.users.push(u);
  saveDB();
  localStorage.setItem(SESSION_KEY, u.id);
  return { user: u, token: "jwt-" + u.id };
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

export function updateUser(patch: Partial<User>): User | null {
  const cur = getCurrentUser();
  if (!cur) return null;
  Object.assign(cur, patch);
  saveDB();
  return cur;
}

export function changePassword(oldPass: string, newPass: string) {
  const cur = getCurrentUser();
  if (!cur) throw new Error("Not signed in");
  if (cur.password !== oldPass) throw new Error("Current password is incorrect");
  cur.password = newPass;
  saveDB();
}

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}