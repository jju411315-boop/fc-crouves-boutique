"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import { categories, type Category, type Product } from "@/lib/products";
import { ProductCard } from "./product-card";

export function ProductBrowser({ products }: { products: Product[] }) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "Tous">(
    categories.includes(initialCategory as Category) ? (initialCategory as Category) : "Tous"
  );

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesQuery =
        !normalized ||
        product.name.toLowerCase().includes(normalized) ||
        product.description.toLowerCase().includes(normalized) ||
        product.category.toLowerCase().includes(normalized);
      const matchesCategory = category === "Tous" || product.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [category, products, query]);

  return (
    <section className="space-y-6">
      <div className="grid gap-3 rounded-lg border border-club-line bg-white p-3 shadow-sm lg:grid-cols-[1fr_auto]">
        <label className="flex min-h-12 items-center gap-3 rounded-md bg-gray-50 px-4">
          <Search size={20} className="text-gray-500" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Rechercher une écharpe, un tee-shirt, un bonnet..."
            className="w-full bg-transparent text-sm font-semibold text-club-dark outline-none placeholder:text-gray-400"
          />
        </label>
        <div className="flex items-center gap-2 overflow-x-auto">
          <span className="hidden items-center gap-1 px-2 text-sm font-black text-club-dark sm:inline-flex">
            <SlidersHorizontal size={18} /> Filtrer
          </span>
          {(["Tous", ...categories] as const).map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={
                category === item
                  ? "whitespace-nowrap rounded-md bg-club-red px-4 py-3 text-sm font-black text-white"
                  : "whitespace-nowrap rounded-md border border-club-line bg-white px-4 py-3 text-sm font-black text-club-ink hover:bg-club-soft"
              }
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-lg border border-dashed border-club-line bg-white p-10 text-center">
          <p className="text-lg font-black text-club-dark">Aucun produit trouvé</p>
          <p className="mt-2 text-sm text-gray-600">Essayez une autre recherche ou une autre catégorie.</p>
        </div>
      )}
    </section>
  );
}
