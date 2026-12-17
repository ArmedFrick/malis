"use client";

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";
import { MENU_ITEMS, type MenuItem } from "@/lib/constants";

export type OrderType = "dine-in" | "pickup" | "delivery";

export type CartItem = {
  item: MenuItem;
  quantity: number;
  notes?: string;
};

type CartContextType = {
  items: CartItem[];
  hydrated: boolean;
  addItem: (item: MenuItem, quantity?: number, notes?: string) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  updateNotes: (itemId: string, notes: string) => void;
  clearCart: () => void;
  totalItems: number;
  orderType: OrderType;
  setOrderType: (type: OrderType) => void;
  tableNumber: string | null;
  setTableNumber: (table: string | null) => void;
};

const STORAGE_KEY = "malis.cart.v1";
const CartContext = createContext<CartContextType | null>(null);

type Stored = {
  items: { id: string; quantity: number; notes?: string }[];
  orderType: OrderType;
  tableNumber: string | null;
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [orderType, setOrderType] = useState<OrderType>("pickup");
  const [tableNumber, setTableNumber] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const s = JSON.parse(raw) as Stored;
        setItems(
          s.items.flatMap((ci) => {
            const item = MENU_ITEMS.find((m) => m.id === ci.id);
            return item ? [{ item, quantity: ci.quantity, notes: ci.notes }] : [];
          })
        );
        setOrderType(s.orderType);
        setTableNumber(s.tableNumber);
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const s: Stored = {
      items: items.map((ci) => ({ id: ci.item.id, quantity: ci.quantity, notes: ci.notes })),
      orderType,
      tableNumber,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  }, [items, orderType, tableNumber, hydrated]);

  const addItem = useCallback((item: MenuItem, quantity = 1, notes?: string) => {
    setItems((prev) => {
      const existing = prev.find((ci) => ci.item.id === item.id);
      if (existing) {
        return prev.map((ci) =>
          ci.item.id === item.id
            ? { ...ci, quantity: ci.quantity + quantity, notes: notes?.trim() ? notes : ci.notes }
            : ci
        );
      }
      return [...prev, { item, quantity, notes: notes?.trim() || undefined }];
    });
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setItems((prev) => prev.filter((ci) => ci.item.id !== itemId));
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    setItems((prev) =>
      quantity <= 0
        ? prev.filter((ci) => ci.item.id !== itemId)
        : prev.map((ci) => (ci.item.id === itemId ? { ...ci, quantity: Math.min(quantity, 20) } : ci))
    );
  }, []);

  const updateNotes = useCallback((itemId: string, notes: string) => {
    setItems((prev) => prev.map((ci) => (ci.item.id === itemId ? { ...ci, notes: notes || undefined } : ci)));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = items.reduce((sum, ci) => sum + ci.quantity, 0);

  return (
    <CartContext
      value={{
        items,
        hydrated,
        addItem,
        removeItem,
        updateQuantity,
        updateNotes,
        clearCart,
        totalItems,
        orderType,
        setOrderType,
        tableNumber,
        setTableNumber,
      }}
    >
      {children}
    </CartContext>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
