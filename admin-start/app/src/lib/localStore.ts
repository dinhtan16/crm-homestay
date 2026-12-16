"use client";
// Small browser-backed list store for CRM lists the shop manages itself (post categories…)
// until their API exists: one localStorage key, shared by every screen via useSyncExternalStore.
import { useSyncExternalStore } from "react";

export function createLocalStore<T>(key: string, seed: T) {
  let cached = seed;
  let lastRaw: string | null | undefined;
  const listeners = new Set<() => void>();

  const get = (): T => {
    if (typeof window === "undefined") return seed;
    try {
      const raw = localStorage.getItem(key);
      if (raw !== lastRaw) {
        lastRaw = raw;
        cached = raw ? (JSON.parse(raw) as T) : seed;
      }
    } catch {
      // Storage blocked or bad JSON: keep the in-memory value.
    }
    return cached;
  };
  const set = (next: T | ((prev: T) => T)) => {
    cached = typeof next === "function" ? (next as (prev: T) => T)(get()) : next;
    const serialized = JSON.stringify(cached);
    let persisted = true;
    try {
      localStorage.setItem(key, serialized);
      lastRaw = serialized;
    } catch {
      persisted = false;
    }
    listeners.forEach((fn) => fn());
    return persisted;
  };
  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    window.addEventListener("storage", listener);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", listener);
    };
  };
  const use = () => useSyncExternalStore(subscribe, get, () => seed);
  return { get, set, use };
}
