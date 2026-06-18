import type { Metadata } from "next";
import { BarChart3, Boxes, Euro, PackageSearch, UsersRound, type LucideIcon } from "lucide-react";
import { categories, formatPrice, products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Tableau de bord administrateur",
  description: "Interface administrateur de la boutique officielle."
};

export default function AdminPage() {
  const stock = products.reduce((sum, product) => sum + Object.values(product.stock).reduce((a, b) => a + b, 0), 0);
  const inventoryValue = products.reduce(
    (sum, product) => sum + Object.values(product.stock).reduce((a, b) => a + b, 0) * product.price,
    0
  );
  const stats: Array<[string, string | number, LucideIcon]> = [
    ["Produits", products.length, PackageSearch],
    ["Stock total", stock, Boxes],
    ["Valeur stock", formatPrice(inventoryValue), Euro],
    ["Clients", "PostgreSQL", UsersRound]
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-black uppercase text-club-red">Administration</p>
          <h1 className="mt-2 text-4xl font-black text-club-dark">Tableau de bord boutique</h1>
          <p className="mt-3 max-w-2xl text-gray-600">Pilotez produits, stocks, commandes, clients, paiements et e-mails transactionnels.</p>
        </div>
        <button className="rounded-md bg-club-red px-5 py-3 text-sm font-black uppercase text-white">Ajouter un produit</button>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([label, value, Icon]) => (
          <div key={label} className="rounded-lg border border-club-line bg-white p-5 shadow-sm">
            <Icon className="text-club-red" size={26} />
            <p className="mt-4 text-sm font-black uppercase text-gray-500">{label}</p>
            <p className="mt-1 text-2xl font-black text-club-dark">{value}</p>
          </div>
        ))}
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="overflow-hidden rounded-lg border border-club-line bg-white shadow-sm">
          <div className="border-b border-club-line p-5">
            <h2 className="text-xl font-black text-club-dark">Gestion des stocks</h2>
          </div>
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-gray-50 text-club-dark">
              <tr>
                <th className="px-5 py-4 font-black">Produit</th>
                <th className="px-5 py-4 font-black">Catégorie</th>
                <th className="px-5 py-4 font-black">Tailles</th>
                <th className="px-5 py-4 text-right font-black">Stock</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-t border-club-line">
                  <td className="px-5 py-4 font-black text-club-dark">{product.name}</td>
                  <td className="px-5 py-4 text-gray-600">{product.category}</td>
                  <td className="px-5 py-4 text-gray-600">{product.sizes.join(", ")}</td>
                  <td className="px-5 py-4 text-right font-black text-club-dark">
                    {Object.values(product.stock).reduce((a, b) => a + b, 0)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <aside className="space-y-4">
          <div className="rounded-lg border border-club-line bg-white p-5 shadow-sm">
            <BarChart3 className="text-club-red" size={26} />
            <h2 className="mt-4 text-xl font-black text-club-dark">Catégories actives</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {categories.map((category) => (
                <span key={category} className="rounded bg-club-soft px-3 py-2 text-xs font-black text-club-red">
                  {category}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-club-line bg-club-dark p-5 text-white shadow-sm">
            <h2 className="text-xl font-black">Production ready</h2>
            <p className="mt-3 text-sm leading-6 text-white/75">
              Branchez PostgreSQL, Stripe, PayPal, SMTP et protégez cette page avec un rôle ADMIN via NextAuth.
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}
