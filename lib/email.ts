import nodemailer from "nodemailer";

export async function sendOrderConfirmation(to: string, orderId: string, total: string) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASSWORD) {
    console.info(`E-mail non envoyé: SMTP non configuré pour la commande ${orderId}.`);
    return;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD
    }
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM ?? "Boutique du Club <noreply@example.com>",
    to,
    subject: `Confirmation de commande ${orderId}`,
    html: `
      <div style="font-family:Arial,sans-serif;color:#111827">
        <h1 style="color:#d90429">Commande confirmée</h1>
        <p>Merci pour votre achat sur la Boutique Officielle Rouge & Blanc.</p>
        <p><strong>Commande :</strong> ${orderId}</p>
        <p><strong>Total :</strong> ${total}</p>
        <p>Vous recevrez un nouvel e-mail dès l'expédition.</p>
      </div>
    `
  });
}
