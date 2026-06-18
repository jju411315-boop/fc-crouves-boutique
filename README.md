# Boutique Officielle Rouge & Blanc

Application e-commerce professionnelle pour un club de football, construite avec Next.js, React, Tailwind CSS, PostgreSQL, Stripe Checkout et PayPal.

## Fonctionnalités incluses

- Accueil professionnel avec bannière et mise en avant produits.
- Catalogue complet avec recherche et filtres par catégorie.
- Fiches produits avec prix, images, détails, tailles et stocks.
- Panier persistant côté navigateur.
- Paiement réel via Stripe Checkout après configuration des clés.
- Paiement réel via PayPal Orders API après configuration des identifiants.
- Création de compte client avec stockage PostgreSQL.
- Historique des commandes prêt à connecter aux données réelles.
- Tableau de bord administrateur pour produits, catégories et stocks.
- Schéma PostgreSQL Prisma pour utilisateurs, produits, variantes, commandes et lignes de commande.
- Webhook Stripe avec e-mail automatique de confirmation.
- Design responsive mobile, tablette et ordinateur.
- Métadonnées SEO Next.js.

## Installation

```bash
npm install
cp .env.example .env
npm run prisma:generate
npm run prisma:seed
npm run dev
```

## Base de données

Créez une base PostgreSQL puis renseignez `DATABASE_URL` dans `.env`.

Pour un déploiement production :

```bash
npx prisma migrate dev --name init
npm run prisma:migrate
npm run prisma:seed
```

## Paiements

Stripe :

- `STRIPE_SECRET_KEY`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_WEBHOOK_SECRET`

Configurez le webhook Stripe vers :

```text
https://votre-domaine.com/api/webhooks/stripe
```

Événement minimum :

```text
checkout.session.completed
```

PayPal :

- `PAYPAL_CLIENT_ID`
- `PAYPAL_CLIENT_SECRET`
- `PAYPAL_MODE=sandbox` ou `PAYPAL_MODE=live`

## E-mails automatiques

Renseignez les variables SMTP :

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASSWORD`
- `SMTP_FROM`

Les confirmations sont envoyées après un paiement Stripe validé par webhook ou après capture PayPal.

## Production

Avant mise en ligne :

- Protéger `/admin` avec une session authentifiée et le rôle `ADMIN`.
- Brancher l’historique `/compte/commandes` aux commandes de l’utilisateur connecté.
- Activer les migrations Prisma sur l’hébergeur.
- Définir `NEXT_PUBLIC_SITE_URL` avec le domaine final.
- Tester Stripe et PayPal en sandbox avant passage en live.

## Déploiement recommandé

- Vercel ou plateforme Node compatible Next.js.
- PostgreSQL managé : Neon, Supabase, Railway, Render ou RDS.
- Stripe Checkout + webhook.
- PayPal REST API.
