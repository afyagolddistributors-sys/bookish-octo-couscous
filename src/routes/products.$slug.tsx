import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BadgeCheck, MessageCircle } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { ProductGallery } from "@/components/product-gallery";
import { getProductById, products, whatsappLink } from "@/lib/products";

export const Route = createFileRoute("/products/$slug")({
  // Unknown slugs fall through to the root not-found page instead of matching.
  params: {
    validate: ({ slug }) => {
      if (!getProductById(slug)) throw new Error(`Unknown product: ${slug}`);
    },
  },
  head: ({ params }) => {
    const product = getProductById(params.slug);
    const title = product
      ? `${product.name} | AfyaGold Distributors Kenya`
      : "Product | AfyaGold Distributors Kenya";
    const description =
      product?.blurb ??
      "Browse the AfyaGold livestock nutrition range and enquire on WhatsApp.";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: product ? `${product.name} — AfyaGold` : "AfyaGold Products" },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  loader: ({ params }) => {
    const product = getProductById(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { product } = Route.useLoaderData();
  const others = products.filter(other => other.id !== product.id);

  return (
    <main className="site-shell">
      <SiteHeader />

      <section className="product-detail section-pad" aria-label={`${product.name} details`}>
        <Link className="product-detail__back" to="/products">
          <ArrowLeft size={15} aria-hidden="true" /> All products
        </Link>

        <div className="product-detail__grid">
          <div className="product-detail__gallery">
            <ProductGallery images={product.images} productName={product.name} />
          </div>

          <div className="product-detail__copy">
            <div className="eyebrow">
              <span className="eyebrow__rule" aria-hidden="true" />
              {product.eyebrow}
            </div>
            <h1>{product.name}</h1>
            <p className="product-detail__blurb">{product.blurb}</p>
            <p className="product-detail__best-for">
              <strong>Best for:</strong> {product.detail.bestFor}
            </p>

            <div className="product-detail__actions">
              <a
                className="button button--primary"
                href={whatsappLink(product.askText)}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} aria-hidden="true" /> Ask about {product.name}
              </a>
              <a className="text-link" href="/#contact">
                Send a pricing enquiry <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="product-detail__body">
          <div className="product-detail__intro">
            <h2>About {product.name}</h2>
            {product.detail.intro.map(paragraph => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>

          <div className="product-detail__benefits">
            <h3>What it offers</h3>
            <ul className="detail-list">
              {product.detail.benefits.map(benefit => (
                <li key={benefit}>
                  <BadgeCheck size={16} aria-hidden="true" /> {benefit}
                </li>
              ))}
            </ul>
            <p className="detail-note">
              For feeding directions, follow the label or ask AfyaGold for guidance.
            </p>
          </div>
        </div>

        {others.length > 0 && (
          <aside className="related-products" aria-label="Also in the AfyaGold range">
            <div className="eyebrow">
              <span className="eyebrow__rule" aria-hidden="true" />
              Also in the range
            </div>
            <div className="related-products__grid">
              {others.map(other => (
                <article key={other.id} className={`related-product related-product--${other.variant}`}>
                  <h3>{other.name}</h3>
                  <p>{other.blurb}</p>
                  <Link
                    className="text-link"
                    to="/products/$slug"
                    params={{ slug: other.id }}
                  >
                    View {other.name} <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </aside>
        )}
      </section>

      <SiteFooter />
    </main>
  );
}
