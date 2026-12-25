import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, PackageCheck, Sprout } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { ProductCard } from "@/components/product-card";
import { products, whatsappHref } from "@/lib/products";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Our Products | AfyaGold Distributors Kenya" },
      {
        name: "description",
        content:
          "Browse the AfyaGold range: Maziwa Mix dairy mineral supplement and Supalick livestock minerals. Ask about sizing, pricing and availability on WhatsApp.",
      },
      { property: "og:title", content: "AfyaGold Products" },
      {
        property: "og:description",
        content:
          "Maziwa Mix and Supalick — livestock nutrition for Kenyan farms, families and wholesale partners.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <main className="site-shell">
      <SiteHeader />

      <section className="products-section section-pad" id="products" aria-label="AfyaGold product range">
        <div className="section-heading">
          <div className="eyebrow">
            <span className="eyebrow__rule" aria-hidden="true" />
            The AfyaGold range
          </div>
          <h2>Nutrition for the work you do.</h2>
          <p>
            Take a closer look at AfyaGold products, then ask the team anything
            — sizing, pricing or the guidance on the label.
          </p>
        </div>

        <div className="product-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <p className="products-footnote">
          For product directions, follow the label or ask AfyaGold for guidance.
        </p>
      </section>

      <section className="audience-section" id="product-help" aria-label="Product support">
        <div className="audience-section__inner">
          <div className="audience-intro">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow__rule" aria-hidden="true" />
              Still deciding?
            </div>
            <h2>Questions are part of service.</h2>
            <p>
              Not sure which product fits your animals? Tell us what you keep
              and what you are aiming for — we will point you to the right option.
            </p>
            <a
              className="button button--light"
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" /> Ask on WhatsApp
            </a>
          </div>

          <div className="audience-cards">
            <article className="audience-card">
              <div className="audience-card__icon">
                <Sprout size={22} strokeWidth={1.6} aria-hidden="true" />
              </div>
              <h3>For livestock keepers</h3>
              <p>Learn what each product offers and how the label says to use it.</p>
              <a
                href={`${whatsappHref}&text=Hello%20AfyaGold%2C%20I%20keep%20livestock%20and%20have%20a%20question%20about%20your%20products.`}
                target="_blank"
                rel="noreferrer"
                aria-label="Ask a question about livestock products on WhatsApp"
              >
                Ask a question <ArrowRight size={15} aria-hidden="true" />
              </a>
            </article>

            <article className="audience-card">
              <div className="audience-card__icon">
                <PackageCheck size={22} strokeWidth={1.6} aria-hidden="true" />
              </div>
              <h3>For retailers and stockists</h3>
              <p>Buying in bulk? Start a conversation about wholesale pricing and stock.</p>
              <a href="/#contact" aria-label="Send a pricing enquiry via the contact form">
                Send a pricing enquiry <ArrowRight size={15} aria-hidden="true" />
              </a>
            </article>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
