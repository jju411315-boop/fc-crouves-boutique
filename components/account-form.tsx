"use client";

import { useState } from "react";
import { Mail, UserPlus } from "lucide-react";

export function AccountForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function submit(formData: FormData) {
    setStatus("loading");
    const response = await fetch("/api/account/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(formData))
    });
    setStatus(response.ok ? "success" : "error");
  }

  return (
    <form action={submit} className="rounded-lg border border-club-line bg-white p-5 shadow-sm">
      <h2 className="text-xl font-black text-club-dark">Créer un compte client</h2>
      <p className="mt-2 text-sm leading-6 text-gray-600">
        Un compte permet de retrouver les commandes, suivre les livraisons et accélérer les prochains achats.
      </p>
      <div className="mt-5 grid gap-4">
        <input name="name" required placeholder="Nom complet" className="h-12 rounded-md border border-club-line px-4 text-sm font-semibold outline-none focus:border-club-red" />
        <input name="email" required type="email" placeholder="E-mail" className="h-12 rounded-md border border-club-line px-4 text-sm font-semibold outline-none focus:border-club-red" />
        <input name="password" required type="password" minLength={8} placeholder="Mot de passe" className="h-12 rounded-md border border-club-line px-4 text-sm font-semibold outline-none focus:border-club-red" />
      </div>
      <button
        disabled={status === "loading"}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-club-red px-5 py-4 text-sm font-black uppercase text-white disabled:bg-gray-300"
      >
        <UserPlus size={20} />
        {status === "loading" ? "Création..." : "Créer mon compte"}
      </button>
      {status === "success" && (
        <p className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-green-700">
          <Mail size={18} /> Compte créé. Vous pouvez brancher NextAuth pour la connexion sécurisée.
        </p>
      )}
      {status === "error" && <p className="mt-4 text-sm font-bold text-club-red">Impossible de créer le compte avec cette configuration.</p>}
    </form>
  );
}
