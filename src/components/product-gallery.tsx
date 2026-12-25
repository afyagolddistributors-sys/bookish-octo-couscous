import { useCallback, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProductImage } from "@/lib/products";

export function ProductGallery({ images }: { images: ProductImage[] }) {
  const [active, setActive] = useState(0);
  const prev = useCallback(() => setActive(i => (i - 1 + images.length) % images.length), [images.length]);
  const next = useCallback(() => setActive(i => (i + 1) % images.length), [images.length]);

  return (
    <div className="product-gallery">
      <div className="product-gallery__main">
        <img src={images[active].src} alt={images[active].alt} loading="lazy" />
        {images.length > 1 && (
          <>
            <button className="product-gallery__arrow product-gallery__arrow--prev" onClick={prev} aria-label="Previous image">
              <ChevronLeft size={16} />
            </button>
            <button className="product-gallery__arrow product-gallery__arrow--next" onClick={next} aria-label="Next image">
              <ChevronRight size={16} />
            </button>
            <div className="product-gallery__dots">
              {images.map((_, i) => (
                <button
                  key={i}
                  className={`product-gallery__dot${i === active ? " product-gallery__dot--active" : ""}`}
                  onClick={() => setActive(i)}
                  aria-label={`View image ${i + 1}`}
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
              aria-label={`View image ${i + 1}`}
            >
              <img src={img.src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
