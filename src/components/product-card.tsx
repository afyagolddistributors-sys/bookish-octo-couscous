import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { ProductGallery } from "@/components/product-gallery";
import { whatsappLink, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className={`product-card product-card--${product.variant}`} aria-label={product.name}>
      <ProductGallery images={product.images} productName={product.name} />
      <div className="product-card__body">
        <div className="product-card__eyebrow">{product.eyebrow}</div>
        <div className="product-card__title-row">
          <h3>{product.name}</h3>
        </div>
        <p>{product.blurb}</p>
        <div className="product-card__actions">
          <Link
            className="product-card__link"
            to="/products/$slug"
            params={{ slug: product.id }}
            aria-label={`View details for ${product.name}`}
          >
            View details <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <a
            className="product-card__link product-card__link--whatsapp"
            href={whatsappLink(product.askText)}
            target="_blank"
            rel="noreferrer"
            aria-label={`Ask about ${product.name} on WhatsApp`}
          >
            <MessageCircle size={14} aria-hidden="true" /> Ask on WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
