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
      { src: "/assets/maziwa-mix-closeup.jpg", alt: "AfyaGold Maziwa Mix 10 kg tub showing label detail" },
      { src: "/assets/maziwa-mix-sizes.jpg", alt: "AfyaGold Maziwa Mix available in 1 kg and 2 kg sizes" },
      { src: "/assets/dairy-mineral-mix.jpg", alt: "AfyaGold dairy mineral mix product" },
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
      { src: "/assets/both-products.jpg", alt: "AfyaGold Maziwa Mix and Supalick products side by side" },
      { src: "/assets/supalick-bag.jpg", alt: "AfyaGold Supalick bag — complete mineral supplement" },
      { src: "/assets/supalick-nyama.jpg", alt: "AfyaGold Nyama Supalick 50 kg bag" },
      { src: "/assets/stocklick-cow.jpg", alt: "Healthy dairy cow in a paddock" },
    ],
  },
];

// Hero uses the combined product shot — clean, no baked-in text
export const heroImage: ProductImage = {
  src: "/assets/both-products.jpg",
  alt: "AfyaGold Maziwa Mix and Supalick livestock nutrition products",
};

export function whatsappLink(message: string): string {
  return `${whatsappHref}&text=${encodeURIComponent(message)}`;
}
