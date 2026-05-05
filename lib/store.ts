"use client";

import { create } from "zustand";
import type { QuoteState, QuoteItem } from "@/types";

let idCounter = 0;

export const useQuoteStore = create<QuoteState>((set) => ({
  items: [],
  addItem: (item) => {
    idCounter += 1;
    set((state) => ({
      items: [...state.items, { ...item, id: `qi-${idCounter}` }],
    }));
  },
  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter((i) => i.id !== id),
    })),
  clearQuote: () => set({ items: [] }),
}));
