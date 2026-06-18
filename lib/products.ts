export type Category =
  | "Écharpes"
  | "Plaids"
  | "Serviettes"
  | "Sacs à dos"
  | "Gants"
  | "Bonnets"
  | "Tee-shirts"
  | "Shorts"
  | "Survêtements";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: Category;
  price: number;
  badge?: string;
  image: string;
  description: string;
  details: string[];
  sizes: string[];
  stock: Record<string, number>;
};

export const categories: Category[] = [
  "Écharpes",
  "Plaids",
  "Serviettes",
  "Sacs à dos",
  "Gants",
  "Bonnets",
  "Tee-shirts",
  "Shorts",
  "Survêtements"
];

export const products: Product[] = [
  {
    id: "scarf-elite",
    slug: "echarpe-elite-rouge-blanc",
    name: "Écharpe Elite Rouge & Blanc",
    category: "Écharpes",
    price: 24.9,
    badge: "Best-seller",
    image: "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?auto=format&fit=crop&w=1200&q=80",
    description: "Écharpe jacquard premium aux couleurs du club, conçue pour les soirs de match.",
    details: ["Maille épaisse", "Finitions frangées", "Logo tissé", "Lavage 30°C"],
    sizes: ["Unique"],
    stock: { Unique: 84 }
  },
  {
    id: "blanket-stadium",
    slug: "plaid-stadium-confort",
    name: "Plaid Stadium Confort",
    category: "Plaids",
    price: 39.9,
    image: "https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?auto=format&fit=crop&w=1200&q=80",
    description: "Plaid doux et chaud pour suivre chaque rencontre depuis la tribune ou le canapé.",
    details: ["Microfibre dense", "150 x 120 cm", "Couleurs résistantes", "Bord brodé"],
    sizes: ["Unique"],
    stock: { Unique: 36 }
  },
  {
    id: "towel-matchday",
    slug: "serviette-matchday",
    name: "Serviette Matchday",
    category: "Serviettes",
    price: 29.9,
    image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1200&q=80",
    description: "Serviette absorbante grand format avec bandes rouges et écusson central.",
    details: ["Coton 500 g/m²", "70 x 140 cm", "Séchage rapide", "Logo brodé"],
    sizes: ["Unique"],
    stock: { Unique: 42 }
  },
  {
    id: "backpack-pro",
    slug: "sac-a-dos-pro-team",
    name: "Sac à dos Pro Team",
    category: "Sacs à dos",
    price: 54.9,
    badge: "Nouveau",
    image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=1200&q=80",
    description: "Sac robuste avec poche ordinateur, compartiment chaussures et détails réfléchissants.",
    details: ["28 litres", "Fond renforcé", "Poche ventilée", "Bretelles ergonomiques"],
    sizes: ["Unique"],
    stock: { Unique: 22 }
  },
  {
    id: "gloves-winter",
    slug: "gants-hiver-supporter",
    name: "Gants Hiver Supporter",
    category: "Gants",
    price: 19.9,
    image: "https://images.unsplash.com/photo-1486286701208-1d58e9338013?auto=format&fit=crop&w=1200&q=80",
    description: "Gants chauds compatibles écran tactile, parfaits pour les matchs en hiver.",
    details: ["Doublure polaire", "Paumes antidérapantes", "Index tactile", "Logo silicone"],
    sizes: ["S", "M", "L", "XL"],
    stock: { S: 12, M: 30, L: 26, XL: 9 }
  },
  {
    id: "beanie-core",
    slug: "bonnet-core-rouge",
    name: "Bonnet Core Rouge",
    category: "Bonnets",
    price: 22.9,
    image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=1200&q=80",
    description: "Bonnet côtelé rouge avec revers blanc et écusson brodé.",
    details: ["Maille douce", "Revers ajustable", "Taille adulte", "Logo brodé"],
    sizes: ["Unique"],
    stock: { Unique: 55 }
  },
  {
    id: "shirt-home",
    slug: "tee-shirt-domicile-club",
    name: "Tee-shirt Domicile Club",
    category: "Tee-shirts",
    price: 34.9,
    badge: "Officiel",
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20b?auto=format&fit=crop&w=1200&q=80",
    description: "Tee-shirt technique respirant inspiré de la tenue domicile.",
    details: ["Coupe athlétique", "Textile respirant", "Col renforcé", "Marquage premium"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    stock: { XS: 8, S: 16, M: 38, L: 34, XL: 18, XXL: 7 }
  },
  {
    id: "shorts-training",
    slug: "short-training-rouge",
    name: "Short Training Rouge",
    category: "Shorts",
    price: 32.9,
    image: "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?auto=format&fit=crop&w=1200&q=80",
    description: "Short léger pour l'entraînement, avec cordon de serrage et poches zippées.",
    details: ["Tissu stretch", "Poches zippées", "Ceinture élastique", "Séchage rapide"],
    sizes: ["S", "M", "L", "XL"],
    stock: { S: 14, M: 29, L: 24, XL: 12 }
  },
  {
    id: "tracksuit-pro",
    slug: "survetement-pro-rouge-blanc",
    name: "Survêtement Pro Rouge & Blanc",
    category: "Survêtements",
    price: 89.9,
    badge: "Premium",
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=1200&q=80",
    description: "Ensemble veste et pantalon au style staff pro, pensé pour les déplacements.",
    details: ["Veste zippée", "Pantalon fuselé", "Empiècements respirants", "Logo thermocollé"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: { S: 10, M: 18, L: 19, XL: 11, XXL: 4 }
  }
];

export function formatPrice(value: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR"
  }).format(value);
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
