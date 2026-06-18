import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const stock = Object.values(product.stock).reduce((total, value) => total + value, 0);

  return (
    <article className="group overflow-hidden rounded-lg border border-club-line bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-premium">
      <Link href={`/produits/${product.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          {product.badge && (
            <span className="absolute left-3 top-3 rounded bg-club-red px-3 py-1 text-xs font-black uppercase text-white">
              {product.badge}
            </span>
          )}
        </div>
        <div className="space-y-3 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-black uppercase tracking-wide text-club-red">{product.category}</p>
              <h3 className="mt-1 text-base font-black text-club-dark">{product.name}</h3>
            </div>
            <p className="whitespace-nowrap text-base font-black text-club-dark">{formatPrice(product.price)}</p>
          </div>
          <p className="line-clamp-2 text-sm leading-6 text-gray-600">{product.description}</p>
          <div className="flex items-center justify-between border-t border-club-line pt-3">
            <span className="text-xs font-bold text-gray-500">{stock} en stock</span>
            <span className="inline-flex items-center gap-1 text-sm font-black text-club-red">
              Voir <ArrowRight size={16} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
