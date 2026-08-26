"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { pieceBySlug, type Piece } from "@/content/pieces";

export type Line = { slug: Piece["slug"]; qty: number };

type Cart = {
  lines: Line[];
  count: number;
  total: number;
  add: (slug: Piece["slug"]) => void;
  setQty: (slug: Piece["slug"], qty: number) => void;
  remove: (slug: Piece["slug"]) => void;
  clear: () => void;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  hydrated: boolean;
};

const KEY = "pearls-cart-v3";
const CartContext = createContext<Cart | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [isOpen, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const first = useRef(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Line[];
        setLines(parsed.filter((l) => pieceBySlug(l.slug) && l.qty > 0));
      }
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch {}
  }, [lines]);

  const add = useCallback((slug: Piece["slug"]) => {
    setLines((ls) => {
      const i = ls.findIndex((l) => l.slug === slug);
      if (i === -1) return [...ls, { slug, qty: 1 }];
      return ls.map((l, j) => (j === i ? { ...l, qty: Math.min(l.qty + 1, 3) } : l));
    });
    setOpen(true);
  }, []);
  const setQty = useCallback((slug: Piece["slug"], qty: number) => {
    setLines((ls) => (qty <= 0 ? ls.filter((l) => l.slug !== slug) : ls.map((l) => (l.slug === slug ? { ...l, qty: Math.min(qty, 3) } : l))));
  }, []);
  const remove = useCallback((slug: Piece["slug"]) => setLines((ls) => ls.filter((l) => l.slug !== slug)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<Cart>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const total = lines.reduce((n, l) => n + l.qty * (pieceBySlug(l.slug)?.price ?? 0), 0);
    return { lines, count, total, add, setQty, remove, clear, isOpen, open: () => setOpen(true), close: () => setOpen(false), hydrated };
  }, [lines, isOpen, add, setQty, remove, clear, hydrated]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart hors de CartProvider");
  return c;
}
