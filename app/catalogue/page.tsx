import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductBrowser } from "@/components/product-browser";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Catalogue",
  description: "Catalogue complet des produits officiels du club de football."
};

export default function CataloguePage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-black uppercase text-club-red">Catalogue officiel</p>
        <h1 className="mt-2 text-4xl font-black text-club-dark">Produits du club</h1>
        <p className="mt-3 max-w-2xl text-gray-600">
          Recherchez par produit, filtrez par catégorie et choisissez les tailles disponibles avant paiement sécurisé.
        </p>
      </div>
      <Suspense fallback={<div className="rounded-lg border border-club-line bg-white p-8 text-sm font-bold text-gray-600">Chargement du catalogue...</div>}>
        <ProductBrowser products={products} />
      </Suspense>
    </main>
  );
}
