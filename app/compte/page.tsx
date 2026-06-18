import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Package, ShieldCheck, type LucideIcon } from "lucide-react";
import { AccountForm } from "@/components/account-form";

export const metadata: Metadata = {
  title: "Compte client",
  description: "Création de compte client pour la boutique officielle."
};

export default function AccountPage() {
  const benefits: Array<[string, LucideIcon]> = [
    ["Historique des commandes", Clock],
    ["Suivi de livraison", Package],
    ["Paiements protégés", ShieldCheck]
  ];

  return (
    <main className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
      <section>
        <p className="text-sm font-black uppercase text-club-red">Espace client</p>
        <h1 className="mt-2 text-4xl font-black text-club-dark">Votre compte supporter</h1>
        <p className="mt-4 max-w-xl text-lg leading-8 text-gray-600">
          Centralisez vos informations, retrouvez l’historique des commandes et recevez les confirmations automatiques après paiement.
        </p>
        <div className="mt-7 grid gap-3">
          {benefits.map(([label, Icon]) => (
            <div key={label} className="flex items-center gap-3 rounded-lg border border-club-line bg-white p-4 shadow-sm">
              <Icon className="text-club-red" size={22} />
              <span className="font-black text-club-dark">{label}</span>
            </div>
          ))}
        </div>
        <Link href="/compte/commandes" className="mt-6 inline-flex rounded-md border border-club-dark px-5 py-3 text-sm font-black uppercase text-club-dark">
          Voir les commandes
        </Link>
      </section>
      <AccountForm />
    </main>
  );
}
