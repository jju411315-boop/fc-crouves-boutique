import { NextResponse } from "next/server";
import { z } from "zod";
import { products } from "@/lib/products";

const bodySchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string(),
        size: z.string(),
        quantity: z.number().int().positive().max(20)
      })
    )
    .min(1)
});

export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Panier invalide" }, { status: 400 });
  }

  const clientId = process.env.PAYPAL_CLIENT_ID;
  const secret = process.env.PAYPAL_CLIENT_SECRET;
  if (!clientId || !secret) {
    return NextResponse.json({ error: "Identifiants PayPal manquants" }, { status: 500 });
  }

  const total = parsed.data.items.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.productId);
    if (!product) throw new Error("Produit introuvable");
    const stock = product.stock[item.size] ?? 0;
    if (stock < item.quantity) throw new Error(`Stock insuffisant pour ${product.name}`);
    return sum + product.price * item.quantity;
  }, 0);

  const baseUrl = process.env.PAYPAL_MODE === "live" ? "https://api-m.paypal.com" : "https://api-m.sandbox.paypal.com";
  const auth = Buffer.from(`${clientId}:${secret}`).toString("base64");

  const tokenResponse = await fetch(`${baseUrl}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: "grant_type=client_credentials"
  });
  const tokenData = await tokenResponse.json();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const orderResponse = await fetch(`${baseUrl}/v2/checkout/orders`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${tokenData.access_token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [
        {
          amount: {
            currency_code: "EUR",
            value: total.toFixed(2)
          }
        }
      ],
      application_context: {
        return_url: `${siteUrl}/checkout/paypal/return`,
        cancel_url: `${siteUrl}/panier`,
        brand_name: "Boutique Officielle Rouge & Blanc",
        shipping_preference: "GET_FROM_FILE"
      }
    })
  });

  const orderData = await orderResponse.json();
  const approval = orderData.links?.find((link: { rel: string; href: string }) => link.rel === "approve");
  return NextResponse.json({ url: approval?.href });
}
