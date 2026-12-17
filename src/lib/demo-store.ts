"use client";

import type { OrderType } from "@/lib/cart-context";

// Browser-only demo persistence. Replaced by Supabase when the backend is wired up.

export type DemoOrder = {
  id: string;
  createdAt: string;
  type: OrderType;
  table?: string | null;
  name: string;
  phone: string;
  address?: string;
  pickupTime?: string;
  notes?: string;
  items: { id: string; name: string; quantity: number; notes?: string }[];
};

export type DemoReservation = {
  id: string;
  createdAt: string;
  date: string;
  time: string;
  guests: number;
  name: string;
  phone: string;
  email?: string;
  notes?: string;
};

export type DemoProfile = { name: string; phone: string; email?: string };

const KEYS = {
  orders: "malis.orders.v1",
  reservations: "malis.reservations.v1",
  profile: "malis.profile.v1",
};

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function newId(prefix: string) {
  const n = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${n}`;
}

export const demoStore = {
  orders: () => read<DemoOrder[]>(KEYS.orders, []),
  order: (id: string) => read<DemoOrder[]>(KEYS.orders, []).find((o) => o.id === id) ?? null,
  saveOrder: (o: DemoOrder) => write(KEYS.orders, [o, ...read<DemoOrder[]>(KEYS.orders, [])].slice(0, 20)),

  reservations: () => read<DemoReservation[]>(KEYS.reservations, []),
  reservation: (id: string) => read<DemoReservation[]>(KEYS.reservations, []).find((r) => r.id === id) ?? null,
  saveReservation: (r: DemoReservation) =>
    write(KEYS.reservations, [r, ...read<DemoReservation[]>(KEYS.reservations, [])].slice(0, 20)),
  cancelReservation: (id: string) =>
    write(KEYS.reservations, read<DemoReservation[]>(KEYS.reservations, []).filter((r) => r.id !== id)),

  profile: () => read<DemoProfile | null>(KEYS.profile, null),
  saveProfile: (p: DemoProfile) => write(KEYS.profile, p),
  signOut: () => localStorage.removeItem(KEYS.profile),
};

export const ORDER_TYPE_LABEL: Record<OrderType, string> = {
  "dine-in": "Dine-in",
  pickup: "Pickup",
  delivery: "Delivery",
};

export function formatDate(iso: string, lang: "en" | "km" = "en") {
  return new Date(iso).toLocaleDateString(lang === "km" ? "km-KH" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
}
