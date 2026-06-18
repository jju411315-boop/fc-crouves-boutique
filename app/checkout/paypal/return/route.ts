import { NextResponse } from "next/server";
import { sendOrderConfirmation } from "@/lib/email";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get("token");
  const clientId = process.env.PAYPAL_CLIENT_ID;
  const secret = process.env.PAYPAL_CLIENT_SECRET;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  if (!token || !clientId || !secret) {
    return NextResponse.redirect(`${siteUrl}/panier`);
  }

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

  const captureResponse = await fetch(`${baseUrl}/v2/checkout/orders/${token}/capture`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${tokenData.access_token}`,
      "Content-Type": "application/json"
    }
  });
  const capture = await captureResponse.json();
  const payerEmail = capture?.payer?.email_address;
  const amount = capture?.purchase_units?.[0]?.payments?.captures?.[0]?.amount?.value;

  if (payerEmail) {
    await sendOrderConfirmation(payerEmail, token, `${amount ?? ""} EUR`);
  }

  return NextResponse.redirect(`${siteUrl}/checkout/success`);
}
