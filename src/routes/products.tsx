import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownRight, ArrowRight, MessageCircle, PackageCheck, Sprout } from "lucide-react";
import { ClosingNote, SiteFooter, SiteHeader } from "@/components/site-chrome";
import { ProductCard } from "@/components/product-card";
import { products, whatsappHref } from "@/lib/products";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Our Products | AfyaGold Distributors Kenya" },
      {
        name: "description",
        content:
          "Browse the AfyaGold product range: Maziwa Mix dairy mineral supplement and Supalick livestock minerals. Ask about sizing, pricing and availability on WhatsApp.",
      },
      { property: "og:title", content: "AfyaGold Products" },
      {
        property: "og:description",
        content: "Maziwa Mix and Supalick — livestock nutrition for Kenyan farms, families and wholesale partners.",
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

      <section className="products-section section-pad" id="products">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow__rule" /> THE AFYAGOLD RANGE</div>
            <h2>Nutrition for the<br /><em>work you do.</em></h2>
          </div>
          <p>Take a closer look at AfyaGold products, then ask the team anything — sizing, pricing or the guidance printed on the label.</p>
        </div>

        <div className="product-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="products-footnote"><span aria-hidden="true">✳</span> For product directions, follow the product label or ask AfyaGold for guidance.</div>
      </section>

      <section className="audience-section" id="product-help">
        <div className="audience-section__inner">
          <div className="audience-intro">
            <div className="eyebrow eyebrow--light"><span className="eyebrow__rule" /> STILL DECIDING?</div>
            <h2>Questions are<br /><em>part of service.</em></h2>
            <p>Not sure which product fits your animals? Tell us what you keep and what you're aiming for — we'll point you to the right option.</p>
            <a className="button button--light" href={whatsappHref} target="_blank" rel="noreferrer">
              <MessageCircle size={18} aria-hidden="true" /> Ask on WhatsApp
            </a>
          </div>
          <div className="audience-cards">
            <article className="audience-card">
              <div className="audience-card__number">01 / THE FARM</div>
              <div className="audience-card__icon"><Sprout size={23} strokeWidth={1.6} aria-hidden="true" /></div>
              <h3>For livestock keepers</h3>
              <p>Learn what each product offers and how the label says to use it.</p>
              <a href="/">Back to the homepage <ArrowDownRight size={17} aria-hidden="true" /></a>
            </article>
            <article className="audience-card audience-card--gold">
              <div className="audience-card__number">02 / THE TRADE</div>
              <div className="audience-card__icon"><PackageCheck size={23} strokeWidth={1.6} aria-hidden="true" /></div>
              <h3>For retailers &amp; partners</h3>
              <p>Buying in bulk? Start a conversation about wholesale pricing and stock.</p>
              <a href="/#contact">Send a pricing enquiry <ArrowRight size={17} aria-hidden="true" /></a>
            </article>
          </div>
        </div>
      </section>

      <ClosingNote />
      <SiteFooter />
    </main>
  );
}
