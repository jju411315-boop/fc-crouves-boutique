import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function CheckoutSuccessPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
      <CheckCircle2 className="mx-auto text-club-red" size={56} />
      <h1 className="mt-5 text-4xl font-black text-club-dark">Commande confirmée</h1>
      <p className="mt-4 text-lg leading-8 text-gray-600">
        Le paiement a été validé. Une confirmation par e-mail est envoyée automatiquement une fois le webhook de paiement configuré.
      </p>
      <Link href="/compte/commandes" className="mt-8 inline-flex rounded-md bg-club-red px-5 py-4 text-sm font-black uppercase text-white">
        Voir mes commandes
      </Link>
    </main>
  );
}
