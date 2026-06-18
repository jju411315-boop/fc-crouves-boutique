import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AddToCart } from "@/components/add-to-cart";
import { formatPrice, getProduct, products } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [product.image]
    }
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const totalStock = Object.values(product.stock).reduce((total, value) => total + value, 0);

  return (
    <main className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-gray-100 shadow-sm lg:sticky lg:top-28 lg:h-fit">
        <Image src={product.image} alt={product.name} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
      </div>

      <section className="space-y-6">
        <div>
          <p className="text-sm font-black uppercase text-club-red">{product.category}</p>
          <h1 className="mt-2 text-4xl font-black leading-tight text-club-dark">{product.name}</h1>
          <p className="mt-4 text-3xl font-black text-club-dark">{formatPrice(product.price)}</p>
          <p className="mt-4 text-lg leading-8 text-gray-600">{product.description}</p>
        </div>

        <AddToCart product={product} />

        <div className="rounded-lg border border-club-line bg-white p-5 shadow-sm">
          <h2 className="text-lg font-black text-club-dark">Détails produit</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {product.details.map((detail) => (
              <li key={detail} className="rounded-md bg-gray-50 px-4 py-3 text-sm font-semibold text-club-ink">
                {detail}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm font-bold text-gray-600">Stock total : {totalStock} pièces.</p>
        </div>
      </section>
    </main>
  );
}
