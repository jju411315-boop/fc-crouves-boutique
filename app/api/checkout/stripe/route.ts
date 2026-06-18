import { NextResponse } from "next/server";
import Stripe from "stripe";
import { z } from "zod";
import { products } from "@/lib/products";

const itemSchema = z.object({
  productId: z.string(),
  size: z.string(),
  quantity: z.number().int().positive().max(20)
});

const bodySchema = z.object({
  items: z.array(itemSchema).min(1)
});

export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Panier invalide" }, { status: 400 });
  }

  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json({ error: "Clé Stripe manquante" }, { status: 500 });
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2025-02-24.acacia"
  });

  const lineItems = parsed.data.items.map((item) => {
    const product = products.find((entry) => entry.id === item.productId);
    if (!product) throw new Error("Produit introuvable");
    const stock = product.stock[item.size] ?? 0;
    if (stock < item.quantity) throw new Error(`Stock insuffisant pour ${product.name}`);

    return {
      quantity: item.quantity,
      price_data: {
        currency: "eur",
        unit_amount: Math.round(product.price * 100),
        product_data: {
          name: `${product.name} - ${item.size}`,
          description: product.description,
          images: [product.image]
        }
      }
    };
  });

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: lineItems,
    success_url: `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/panier`,
    billing_address_collection: "required",
    shipping_address_collection: {
      allowed_countries: ["FR", "BE", "CH", "LU", "MC"]
    },
    phone_number_collection: { enabled: true },
    automatic_tax: { enabled: true },
    metadata: {
      source: "club-football-shop",
      cart: JSON.stringify(parsed.data.items)
    }
  });

  return NextResponse.json({ url: session.url });
}
