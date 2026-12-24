"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api } from "@/lib/client";
import type { Me, Product } from "@/lib/types";

export type CartLine = { id: number; slug: string; name: string; imageUrl: string | null; price: number; stock: number; quantity: number };

type Store = {
  me: Me | null | undefined; // undefined: chưa biết, đang hỏi server
  setMe: (me: Me | null) => void;
  cart: CartLine[];
  add: (p: Product, quantity: number) => void;
  setQuantity: (id: number, quantity: number) => void;
  remove: (id: number) => void;
  clear: () => void;
  toast: (message: string) => void;
};

const Context = createContext<Store | null>(null);
const KEY = "lk_cart";
const MAX_PER_ITEM = 20;

export function useStore() {
  const store = useContext(Context);
  if (!store) throw new Error("useStore phải nằm trong <Providers>");
  return store;
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const [me, setMe] = useState<Me | null | undefined>(undefined);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem(KEY) ?? "[]"));
    } catch {
      localStorage.removeItem(KEY);
    }
    api<Me>("/auth/me").then(setMe).catch(() => setMe(null));
  }, []);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 2600);
    return () => clearTimeout(timer);
  }, [message]);

  const update = useCallback((change: (old: CartLine[]) => CartLine[]) => {
    setCart((old) => {
      const next = change(old);
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const store: Store = {
    me, setMe, cart, toast: setMessage,
    add: (p, quantity) => {
      const limit = Math.min(p.stock, MAX_PER_ITEM);
      update((old) => {
        const line = old.find((x) => x.id === p.id);
        const total = Math.min((line?.quantity ?? 0) + quantity, limit);
        const next = { id: p.id, slug: p.slug, name: p.name, imageUrl: p.imageUrl, price: p.price, stock: p.stock, quantity: total };
        return line ? old.map((x) => (x.id === p.id ? next : x)) : [...old, next];
      });
      setMessage("Đã thêm vào giỏ hàng");
    },
    setQuantity: (id, quantity) =>
      update((old) => old.map((x) => (x.id === id ? { ...x, quantity: Math.max(1, Math.min(quantity, x.stock, MAX_PER_ITEM)) } : x))),
    remove: (id) => update((old) => old.filter((x) => x.id !== id)),
    clear: () => update(() => []),
  };

  return (
    <Context.Provider value={store}>
      {children}
      <div className="toast" role="status" data-show={message !== ""}>{message}</div>
    </Context.Provider>
  );
}
