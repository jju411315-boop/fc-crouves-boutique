"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "./products";

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  size: string;
  quantity: number;
  maxStock: number;
};

type CartState = {
  items: CartItem[];
  addItem: (product: Product, size: string, quantity?: number) => void;
  removeItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clear: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (product, size, quantity = 1) =>
        set((state) => {
          const current = state.items.find((item) => item.productId === product.id && item.size === size);
          const maxStock = product.stock[size] ?? 0;
          if (current) {
            return {
              items: state.items.map((item) =>
                item.productId === product.id && item.size === size
                  ? { ...item, quantity: Math.min(item.quantity + quantity, maxStock) }
                  : item
              )
            };
          }

          return {
            items: [
              ...state.items,
              {
                productId: product.id,
                slug: product.slug,
                name: product.name,
                image: product.image,
                price: product.price,
                size,
                quantity: Math.min(quantity, maxStock),
                maxStock
              }
            ]
          };
        }),
      removeItem: (productId, size) =>
        set((state) => ({
          items: state.items.filter((item) => !(item.productId === productId && item.size === size))
        })),
      updateQuantity: (productId, size, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId && item.size === size
              ? { ...item, quantity: Math.max(1, Math.min(quantity, item.maxStock)) }
              : item
          )
        })),
      clear: () => set({ items: [] })
    }),
    { name: "club-shop-cart" }
  )
);

export function cartTotal(items: CartItem[]) {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
}
