"use client";

const STORAGE_KEY = "neer_saved_listings";

export function getSavedIds(): string[] {
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}

export function toggleSaved(id: string): boolean {
  const ids = getSavedIds();
  const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next.includes(id);
}

export function isSaved(id: string): boolean {
  return getSavedIds().includes(id);
}
