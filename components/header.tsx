"use client";

import Link from "next/link";
import { Menu, Search, ShieldCheck, ShoppingBag, UserRound } from "lucide-react";
import { useCart } from "@/lib/cart";

export function Header() {
  const count = useCart((state) => state.items.reduce((total, item) => total + item.quantity, 0));

  return (
    <header className="sticky top-0 z-50 border-b border-club-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Accueil Boutique Club">
          <span className="grid h-11 w-11 place-items-center rounded bg-club-red text-lg font-black text-white">FC</span>
          <span>
            <span className="block text-sm font-black uppercase tracking-wide text-club-dark">Boutique Officielle</span>
            <span className="block text-xs font-semibold text-gray-500">Rouge & Blanc</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-bold text-club-ink lg:flex">
          <Link href="/catalogue">Catalogue</Link>
          <Link href="/catalogue?category=Tee-shirts">Maillots & textile</Link>
          <Link href="/compte/commandes">Mes commandes</Link>
          <Link href="/admin">Admin</Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link className="hidden rounded-full p-2 text-club-ink hover:bg-club-soft sm:inline-flex" href="/catalogue" aria-label="Rechercher">
            <Search size={21} />
          </Link>
          <Link className="hidden rounded-full p-2 text-club-ink hover:bg-club-soft sm:inline-flex" href="/compte" aria-label="Compte client">
            <UserRound size={21} />
          </Link>
          <Link className="relative rounded-full bg-club-dark p-2 text-white shadow-sm hover:bg-black" href="/panier" aria-label="Panier">
            <ShoppingBag size={21} />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-club-red px-1 text-xs font-black">
                {count}
              </span>
            )}
          </Link>
          <button className="rounded-full p-2 text-club-ink hover:bg-club-soft lg:hidden" aria-label="Menu">
            <Menu size={22} />
          </button>
        </div>
      </div>
      <div className="border-t border-club-line bg-club-dark text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-xs font-semibold sm:px-6 lg:px-8">
          <ShieldCheck size={16} />
          Paiement sécurisé Stripe et PayPal, livraison suivie, retours sous 30 jours.
        </div>
      </div>
    </header>
  );
}
