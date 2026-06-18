import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";

export const metadata: Metadata = {
  title: "Panier",
  description: "Panier d'achat de la boutique officielle du club."
};

export default function CartPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-black uppercase text-club-red">Commande</p>
        <h1 className="mt-2 text-4xl font-black text-club-dark">Panier d'achat</h1>
      </div>
      <CartView />
    </main>
  );
}
