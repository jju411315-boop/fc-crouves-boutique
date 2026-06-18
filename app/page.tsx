import Link from "next/link";
import { ArrowRight, BadgeCheck, PackageCheck, ShieldCheck, Truck, type LucideIcon } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { categories, products } from "@/lib/products";

export default function HomePage() {
  const featured = products.filter((product) => product.badge).slice(0, 3);
  const promises: Array<[string, LucideIcon]> = [
    ["Paiement sécurisé", ShieldCheck],
    ["Stocks en temps réel", PackageCheck],
    ["Produits officiels", BadgeCheck],
    ["Livraison suivie", Truck]
  ];

  return (
    <main>
      <section className="hero-pattern text-white">
        <div className="mx-auto grid min-h-[640px] max-w-7xl content-end px-4 pb-10 pt-24 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-4 inline-flex rounded bg-white px-3 py-1 text-xs font-black uppercase tracking-wide text-club-red">
              Nouvelle collection officielle
            </p>
            <h1 className="text-4xl font-black leading-tight sm:text-6xl lg:text-7xl">Boutique Officielle Rouge & Blanc</h1>
            <p className="mt-5 max-w-2xl text-lg font-semibold leading-8 text-white/90">
              Équipez-vous comme les joueurs et vivez chaque match avec les accessoires, textiles et essentiels supporters du club.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/catalogue" className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-4 text-sm font-black uppercase text-club-dark">
                Voir le catalogue <ArrowRight size={18} />
              </Link>
              <Link href="/catalogue?category=Survêtements" className="inline-flex items-center gap-2 rounded-md border border-white/70 px-5 py-4 text-sm font-black uppercase text-white">
                Collection pro
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-club-line bg-white">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {promises.map(([label, Icon]) => (
            <div key={label} className="flex items-center gap-3">
              <Icon className="text-club-red" size={24} />
              <span className="text-sm font-black text-club-dark">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-black uppercase text-club-red">Catégories</p>
            <h2 className="mt-2 text-3xl font-black text-club-dark">Tout l’équipement supporter</h2>
          </div>
          <Link href="/catalogue" className="hidden text-sm font-black uppercase text-club-red sm:inline-flex">
            Tout voir
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-9">
          {categories.map((category) => (
            <Link
              key={category}
              href={`/catalogue?category=${encodeURIComponent(category)}`}
              className="rounded-lg border border-club-line bg-white p-4 text-center text-sm font-black text-club-dark shadow-sm hover:border-club-red hover:bg-club-soft"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7">
            <p className="text-sm font-black uppercase text-club-red">Sélection</p>
            <h2 className="mt-2 text-3xl font-black text-club-dark">Produits mis en avant</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
