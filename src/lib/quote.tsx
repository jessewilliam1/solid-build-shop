import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { products, type Product } from "@/data/products";

type Line = { id: string; qty: number };
interface QuoteCtx {
  items: { product: Product; qty: number }[];
  count: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  has: (id: string) => boolean;
  bump: number;
}

const Ctx = createContext<QuoteCtx | null>(null);
const KEY = "reidolar:orcamento";

function read(): Line[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as Line[]) : [];
    return Array.isArray(parsed) ? parsed.filter((l) => products.some((p) => p.id === l.id)) : [];
  } catch {
    return [];
  }
}

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>(read);
  const [open, setOpen] = useState(false);
  const [bump, setBump] = useState(0);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch { /* sem storage, segue em memória */ }
  }, [lines]);

  const add = useCallback((id: string, qty = 1) => {
    setLines((prev) => {
      const found = prev.find((l) => l.id === id);
      return found ? prev.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l)) : [...prev, { id, qty }];
    });
    setBump((b) => b + 1);
  }, []);
  const setQty = useCallback((id: string, qty: number) => {
    setLines((prev) => prev.map((l) => (l.id === id ? { ...l, qty: Math.max(1, Math.min(9999, qty)) } : l)));
  }, []);
  const remove = useCallback((id: string) => setLines((prev) => prev.filter((l) => l.id !== id)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<QuoteCtx>(() => {
    const items = lines
      .map((l) => ({ product: products.find((p) => p.id === l.id)!, qty: l.qty }))
      .filter((i) => i.product);
    return {
      items,
      count: items.length,
      open,
      setOpen,
      add,
      setQty,
      remove,
      clear,
      has: (id) => lines.some((l) => l.id === id),
      bump,
    };
  }, [lines, open, add, setQty, remove, clear, bump]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useQuote() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useQuote fora do QuoteProvider");
  return c;
}
