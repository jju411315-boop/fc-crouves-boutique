"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/products";

export function AddToCart({ product }: { product: Product }) {
  const [size, setSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCart((state) => state.addItem);
  const maxStock = product.stock[size] ?? 0;

  function submit() {
    addItem(product, size, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div className="space-y-5 rounded-lg border border-club-line bg-white p-5 shadow-sm">
      <div>
        <p className="text-sm font-black uppercase text-club-dark">Taille</p>
        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {product.sizes.map((item) => {
            const disabled = (product.stock[item] ?? 0) <= 0;
            return (
              <button
                key={item}
                disabled={disabled}
                onClick={() => {
                  setSize(item);
                  setQuantity(1);
                }}
                className={
                  size === item
                    ? "rounded-md bg-club-dark px-3 py-3 text-sm font-black text-white"
                    : "rounded-md border border-club-line px-3 py-3 text-sm font-black text-club-ink hover:border-club-red disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400"
                }
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-black uppercase text-club-dark">Quantité</p>
          <p className="mt-1 text-sm text-gray-600">{maxStock} disponibles</p>
        </div>
        <div className="flex h-12 items-center rounded-md border border-club-line">
          <button className="grid h-12 w-12 place-items-center" onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Réduire">
            <Minus size={18} />
          </button>
          <span className="grid h-12 w-12 place-items-center border-x border-club-line text-sm font-black">{quantity}</span>
          <button
            className="grid h-12 w-12 place-items-center"
            onClick={() => setQuantity(Math.min(maxStock, quantity + 1))}
            aria-label="Augmenter"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>

      <button
        disabled={maxStock <= 0}
        onClick={submit}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-club-red px-5 py-4 text-sm font-black uppercase text-white shadow-sm transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        <ShoppingBag size={20} />
        {added ? "Ajouté au panier" : "Ajouter au panier"}
      </button>
    </div>
  );
}
