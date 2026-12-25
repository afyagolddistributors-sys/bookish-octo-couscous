export const whatsappNumber = "254719829299";
export const whatsappHref = `https://wa.me/${whatsappNumber}?text=Hello%20AfyaGold%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20products.`;

export type ProductImage = { src: string; alt: string };

export type ProductDetail = {
  /** Lead paragraphs for the product detail page. */
  intro: string[];
  /** Short benefit bullets, kept consistent with the label and catalogue. */
  benefits: string[];
  /** One-line audience summary, e.g. "Dairy cattle". */
  bestFor: string;
};

export type Product = {
  id: string;
  name: string;
  variant: "mix" | "supalick";
  eyebrow: string;
  blurb: string;
  askText: string;
  aboutText: string;
  images: ProductImage[];
  detail: ProductDetail;
};

// Only clean product photos — no marketing posters with baked-in phone numbers or promo text
export const products: Product[] = [
  {
    id: "maziwa-mix",
    name: "Maziwa Mix",
    variant: "mix",
    eyebrow: "Dairy Range",
    blurb: "Dairy mineral supplement with added vitamins for high-yielding dairy cattle.",
    askText: "Hello AfyaGold, I'm interested in Maziwa Mix.",
    aboutText: "Hello AfyaGold, please tell me about Maziwa Mix.",
    images: [
      { src: "/assets/maziwa-mix-closeup.jpg", alt: "AfyaGold Maziwa Mix 10 kg bucket" },
      { src: "/assets/maziwa-mix-sizes.jpg", alt: "AfyaGold Maziwa Mix 1 kg and 2 kg sizes" },
    ],
    detail: {
      intro: [
        "Maziwa Mix is AfyaGold's dairy mineral supplement, blended with added vitamins for high-yielding dairy cattle. It is made for Kenyan dairy set-ups, where routine feeds alone may not cover everything a milking herd draws on.",
        "Whether you keep a few cows or run a larger dairy operation, ask the team how Maziwa Mix fits your feeding programme, and about pack sizes and current pricing.",
      ],
      benefits: [
        "Mineral supplementation formulated for dairy cattle",
        "Added vitamins for high-yielding herds",
        "Simple to offer alongside your regular feeding routine",
        "Made for Kenyan dairy keeping, from a few cows upwards",
      ],
      bestFor: "Dairy cattle",
    },
  },
  {
    id: "supalick",
    name: "Supalick",
    variant: "supalick",
    eyebrow: "Livestock Range",
    blurb: "A complete mineral supplement for growing and finishing livestock.",
    askText: "Hello AfyaGold, I'm interested in Supalick.",
    aboutText: "Hello AfyaGold, please tell me about Supalick.",
    images: [
      { src: "/assets/supalick-bag.jpg", alt: "AfyaGold Supalick bag — complete mineral supplement for fast growth" },
      { src: "/assets/supalick-growth.jpg", alt: "AfyaGold Supalick — for speedy growth" },
      { src: "/assets/stocklick-cow.jpg", alt: "Healthy cattle in a paddock" },
    ],
    detail: {
      intro: [
        "Supalick is AfyaGold's complete mineral supplement for growing and finishing livestock. It is made for the months when animals are building frame and condition, when steady nutrition matters most.",
        "Ask the AfyaGold team about offering Supalick to your animals, or about stocking it as a retailer or stockist.",
      ],
      benefits: [
        "Complete mineral supplementation for growing livestock",
        "Made for the growth and finishing stages",
        "Fits everyday livestock keeping across Kenya",
        "Available to ask about for retail and wholesale stocking",
      ],
      bestFor: "Growing and finishing livestock",
    },
  },
];

// Hero: clean solo product shot — bucket only, no baked-in promo text
export const heroImage: ProductImage = {
  src: "/assets/maziwa-mix-closeup.jpg",
  alt: "AfyaGold Maziwa Mix 10 kg dairy mineral supplement",
};

export function whatsappLink(message: string): string {
  return `${whatsappHref}&text=${encodeURIComponent(message)}`;
}

/** Detail-page lookup: every product's detail page lives at /products/:id. */
export function getProductById(slug: string): Product | undefined {
  return products.find(product => product.id === slug);
}
