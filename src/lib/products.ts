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

export const products: Product[] = [
  {
    id: "maziwa-mix",
    name: "Maziwa Mix",
    variant: "mix",
    eyebrow: "DAIRY RANGE",
    blurb: "Dairy mineral supplement with added vitamins for high-yielding dairy cattle.",
    askText: "Hello AfyaGold, I'm interested in Maziwa Mix.",
    aboutText: "Hello AfyaGold, please tell me about Maziwa Mix.",
    images: [
      { src: "/assets/maziwa-mix-field.jpg", alt: "AfyaGold Maziwa Mix tub on wooden crate in a lush dairy farm field" },
      { src: "/assets/maziwa-mix-promo.jpg", alt: "Revolutionize Your Dairy Farm – Afya Gold Maziwa Mix promo" },
      { src: "/assets/maziwa-mix-trusted.jpg", alt: "Trusted by Farmers Across Kenya – Maziwa Mix banner" },
      { src: "/assets/maziwa-mix-closeup.jpg", alt: "AfyaGold Maziwa Mix 10 kg tub close-up showing label" },
      { src: "/assets/maziwa-mix-sizes.jpg", alt: "AfyaGold Maziwa Mix available in 1 kg and 2 kg sizes" },
    ],
  },
  {
    id: "supalick",
    name: "Supalick",
    variant: "supalick",
    eyebrow: "LIVESTOCK RANGE",
    blurb: "A complete mineral supplement presented for growing and finishing livestock.",
    askText: "Hello AfyaGold, I'm interested in Supalick.",
    aboutText: "Hello AfyaGold, please tell me about Supalick.",
    images: [
      { src: "/assets/both-products.jpg", alt: "AfyaGold Maziwa Mix and Supalick products side by side" },
      { src: "/assets/supalick-bag.jpg", alt: "AfyaGold Supalick orange bag – Complete Mineral Supplement For Fast Growth" },
      { src: "/assets/supalick-nyama.jpg", alt: "AfyaGold Nyama Supalick 50 kg bag – For Speedy Growth" },
      { src: "/assets/stocklick-cow.jpg", alt: "Healthy dairy cow walking in a paddock with AfyaGold Stocklick products" },
    ],
  },
];

export const galleryImages: ProductImage[] = [
  { src: "/assets/maziwa-mix-field.jpg", alt: "Maziwa Mix on farm" },
  { src: "/assets/maziwa-mix-trusted.jpg", alt: "Trusted by farmers" },
  { src: "/assets/both-products.jpg", alt: "Full AfyaGold range" },
  { src: "/assets/stocklick-cow.jpg", alt: "Healthy herd" },
  { src: "/assets/supalick-nyama.jpg", alt: "Supalick Nyama" },
  { src: "/assets/afyagold-logo.jpg", alt: "AfyaGold brand" },
];

export function whatsappLink(message: string): string {
  return `${whatsappHref}&text=${encodeURIComponent(message)}`;
}
