import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import { ProductGallery } from "@/components/product-gallery";
import { whatsappLink, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className={`product-card product-card--${product.variant}`}>
      <ProductGallery images={product.images} />
      <div className="product-card__body">
        <div className="product-card__eyebrow">{product.eyebrow}</div>
        <div className="product-card__title-row">
          <h3>{product.name}</h3>
          <a className="circle-link" href={whatsappLink(product.askText)} target="_blank" rel="noreferrer" aria-label={`Ask about ${product.name}`}>
            <ArrowRight size={19} aria-hidden="true" />
          </a>
        </div>
        <p>{product.blurb}</p>
        <div className="product-card__actions">
          <Link className="product-card__link" to="/products">
            View product details <ChevronRight size={15} aria-hidden="true" />
          </Link>
          <a className="product-card__link" href={whatsappLink(product.aboutText)} target="_blank" rel="noreferrer">
            Ask about this product <ChevronRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
