import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: {
    default: "Boutique Officielle Rouge & Blanc",
    template: "%s | Boutique Officielle Rouge & Blanc"
  },
  description:
    "Boutique en ligne officielle du club de football : écharpes, tee-shirts, shorts, survêtements, bonnets, gants et accessoires supporters.",
  keywords: ["boutique football", "club football", "écharpes", "tee-shirts", "survêtements", "supporters"],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  openGraph: {
    title: "Boutique Officielle Rouge & Blanc",
    description: "Produits officiels du club, paiement sécurisé Stripe et PayPal.",
    type: "website",
    locale: "fr_FR"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
