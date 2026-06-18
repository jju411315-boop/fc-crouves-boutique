import type { Metadata } from "next";
import { formatPrice } from "@/lib/products";

export const metadata: Metadata = {
  title: "Historique des commandes",
  description: "Historique des commandes client."
};

const sampleOrders = [
  { id: "CMD-24018", date: "18 juin 2026", status: "Payée", total: 124.7, items: "Survêtement Pro, Écharpe Elite" },
  { id: "CMD-23974", date: "02 juin 2026", status: "Expédiée", total: 57.8, items: "Bonnet Core, Gants Hiver" }
];

export default function OrdersPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-black uppercase text-club-red">Espace client</p>
        <h1 className="mt-2 text-4xl font-black text-club-dark">Historique des commandes</h1>
        <p className="mt-3 max-w-2xl text-gray-600">Cette vue est prête à être connectée aux commandes PostgreSQL de l’utilisateur connecté.</p>
      </div>
      <div className="overflow-hidden rounded-lg border border-club-line bg-white shadow-sm">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-club-dark text-white">
            <tr>
              <th className="px-5 py-4 font-black">Commande</th>
              <th className="px-5 py-4 font-black">Date</th>
              <th className="px-5 py-4 font-black">Produits</th>
              <th className="px-5 py-4 font-black">Statut</th>
              <th className="px-5 py-4 text-right font-black">Total</th>
            </tr>
          </thead>
          <tbody>
            {sampleOrders.map((order) => (
              <tr key={order.id} className="border-t border-club-line">
                <td className="px-5 py-4 font-black text-club-dark">{order.id}</td>
                <td className="px-5 py-4 text-gray-600">{order.date}</td>
                <td className="px-5 py-4 text-gray-600">{order.items}</td>
                <td className="px-5 py-4">
                  <span className="rounded bg-green-100 px-3 py-1 text-xs font-black uppercase text-green-700">{order.status}</span>
                </td>
                <td className="px-5 py-4 text-right font-black text-club-dark">{formatPrice(order.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
