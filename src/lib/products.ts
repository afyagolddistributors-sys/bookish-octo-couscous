export const whatsappNumber = "254719829299";
export const whatsappHref = `https://wa.me/${whatsappNumber}?text=Hello%20AfyaGold%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20products.`;

export type ProductImage = { src: string; alt: string };

export type Product = {
  id: string;
  name: string;
  variant: "mix" | "supalick";
  eyebrow: string;
  blurb: string;
  askText: string;
  aboutText: string;
  images: ProductImage[];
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
