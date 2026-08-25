// Central in-memory DB instance hydrated from localStorage.
import { seed, type DBShape } from "./db";

const KEY = "aurelle_db_v1";

function load(): DBShape {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DBShape;
      if (parsed && parsed.products && parsed.settings) return parsed;
    }
  } catch {
    /* ignore corrupt storage */
  }
  return seed();
}

export const db: DBShape = load();

export function saveDB() {
  try {
    localStorage.setItem(KEY, JSON.stringify(db));
  } catch {
    /* storage full - ignore */
  }
}

export function getDB(): DBShape {
  return db;
}

export function resetDB() {
  const fresh = seed();
  Object.keys(fresh).forEach((k) => {
    (db as unknown as Record<string, unknown>)[k] = (fresh as unknown as Record<string, unknown>)[k];
  });
  saveDB();
}