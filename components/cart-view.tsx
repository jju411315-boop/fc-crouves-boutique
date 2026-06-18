"use client";

import Image from "next/image";
import Link from "next/link";
import { CreditCard, Minus, Plus, Trash2 } from "lucide-react";
import { cartTotal, useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/products";

export function CartView() {
  const { items, removeItem, updateQuantity } = useCart();
  const total = cartTotal(items);

  async function checkout(provider: "stripe" | "paypal") {
    const response = await fetch(`/api/checkout/${provider}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items })
    });
    const data = await response.json();
    if (data.url) window.location.href = data.url;
  }

  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-club-line bg-white p-10 text-center shadow-sm">
        <p className="text-xl font-black text-club-dark">Votre panier est vide</p>
        <p className="mt-2 text-gray-600">Découvrez les produits officiels du club.</p>
        <Link href="/catalogue" className="mt-6 inline-flex rounded-md bg-club-red px-5 py-3 text-sm font-black text-white">
          Voir le catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <div className="space-y-4">
        {items.map((item) => (
          <article key={`${item.productId}-${item.size}`} className="grid gap-4 rounded-lg border border-club-line bg-white p-4 shadow-sm sm:grid-cols-[120px_1fr_auto]">
            <div className="relative aspect-square overflow-hidden rounded-md bg-gray-100">
              <Image src={item.image} alt={item.name} fill sizes="120px" className="object-cover" />
            </div>
            <div>
              <Link href={`/produits/${item.slug}`} className="text-lg font-black text-club-dark hover:text-club-red">
                {item.name}
              </Link>
              <p className="mt-1 text-sm font-semibold text-gray-600">Taille {item.size}</p>
              <p className="mt-3 text-sm font-black text-club-dark">{formatPrice(item.price)}</p>
            </div>
            <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
              <div className="flex h-11 items-center rounded-md border border-club-line">
                <button className="grid h-11 w-10 place-items-center" onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)} aria-label="Réduire">
                  <Minus size={16} />
                </button>
                <span className="grid h-11 w-10 place-items-center border-x border-club-line text-sm font-black">{item.quantity}</span>
                <button className="grid h-11 w-10 place-items-center" onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)} aria-label="Augmenter">
                  <Plus size={16} />
                </button>
              </div>
              <button className="rounded-md p-2 text-gray-500 hover:bg-club-soft hover:text-club-red" onClick={() => removeItem(item.productId, item.size)} aria-label="Supprimer">
                <Trash2 size={18} />
              </button>
            </div>
          </article>
        ))}
      </div>

      <aside className="h-fit rounded-lg border border-club-line bg-white p-5 shadow-sm">
        <h2 className="text-xl font-black text-club-dark">Récapitulatif</h2>
        <div className="mt-5 space-y-3 border-y border-club-line py-5 text-sm">
          <div className="flex justify-between">
            <span>Sous-total</span>
            <strong>{formatPrice(total)}</strong>
          </div>
          <div className="flex justify-between">
            <span>Livraison</span>
            <strong>Calculée au paiement</strong>
          </div>
        </div>
        <div className="flex justify-between py-5 text-lg font-black text-club-dark">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
        <div className="space-y-3">
          <button onClick={() => checkout("stripe")} className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-club-red px-5 py-4 text-sm font-black uppercase text-white">
            <CreditCard size={20} /> Payer avec Stripe
          </button>
          <button onClick={() => checkout("paypal")} className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-club-dark px-5 py-4 text-sm font-black uppercase text-club-dark">
            PayPal
          </button>
        </div>
      </aside>
    </div>
  );
}
