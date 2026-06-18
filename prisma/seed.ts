import { PrismaClient } from "@prisma/client";
import { products } from "../lib/products";

const prisma = new PrismaClient();

async function main() {
  for (const product of products) {
    await prisma.product.upsert({
      where: { id: product.id },
      update: {
        slug: product.slug,
        name: product.name,
        category: product.category,
        description: product.description,
        image: product.image,
        priceCents: Math.round(product.price * 100),
        variants: {
          deleteMany: {},
          create: product.sizes.map((size) => ({
            size,
            stock: product.stock[size] ?? 0
          }))
        }
      },
      create: {
        id: product.id,
        slug: product.slug,
        name: product.name,
        category: product.category,
        description: product.description,
        image: product.image,
        priceCents: Math.round(product.price * 100),
        variants: {
          create: product.sizes.map((size) => ({
            size,
            stock: product.stock[size] ?? 0
          }))
        }
      }
    });
  }
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
