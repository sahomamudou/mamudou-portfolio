"use client";

import { useSyncExternalStore } from "react";

// Roadmap progress lives only in this browser (localStorage). No account needed.
const KEY = "learn-roadmap-v1";
const EVENT = "learn-progress-change";

function read(): string {
  try {
    return localStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

export function saveProgress(ids: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify([...new Set(ids)]));
  } catch {
    // Storage blocked (private mode etc.): progress just won't be remembered
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Tick or untick one step, starting from what's saved now (not a possibly stale copy). */
export function toggleStep(id: string) {
  const next = new Set(parseProgress(read()));
  if (next.has(id)) next.delete(id);
  else next.add(id);
  saveProgress([...next]);
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange); // other tabs
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function parseProgress(raw: string): string[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

/** The raw saved string; components parse it. Empty on the server and during hydration. */
export function useProgressRaw() {
  return useSyncExternalStore(subscribe, read, () => "[]");
}
