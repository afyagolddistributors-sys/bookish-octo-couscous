import { useCallback, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProductImage } from "@/lib/products";

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [active, setActive] = useState(0);

  const prev = useCallback(
    () => setActive(i => (i - 1 + images.length) % images.length),
    [images.length],
  );
  const next = useCallback(
    () => setActive(i => (i + 1) % images.length),
    [images.length],
  );

  return (
    <div className="product-gallery" role="region" aria-label={`${productName} photos`}>
      <div className="product-gallery__main">
        <img
          src={images[active].src}
          alt={images[active].alt}
          loading="lazy"
        />
        {images.length > 1 && (
          <>
            <button
              className="product-gallery__arrow product-gallery__arrow--prev"
              onClick={prev}
              aria-label="Previous photo"
              type="button"
            >
              <ChevronLeft size={15} aria-hidden="true" />
            </button>
            <button
              className="product-gallery__arrow product-gallery__arrow--next"
              onClick={next}
              aria-label="Next photo"
              type="button"
            >
              <ChevronRight size={15} aria-hidden="true" />
            </button>
            <div className="product-gallery__dots" role="tablist" aria-label="Select photo">
              {images.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === active}
                  className={`product-gallery__dot${i === active ? " product-gallery__dot--active" : ""}`}
                  onClick={() => setActive(i)}
                  aria-label={`Photo ${i + 1} of ${images.length}`}
                  type="button"
                />
              ))}
            </div>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="product-gallery__thumbs">
          {images.map((img, i) => (
            <button
              key={i}
              className={`product-gallery__thumb${i === active ? " product-gallery__thumb--active" : ""}`}
              onClick={() => setActive(i)}
              aria-label={`View photo ${i + 1}: ${img.alt}`}
              aria-pressed={i === active}
              type="button"
            >
              <img src={img.src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
