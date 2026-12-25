import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { whatsappHref, products } from "@/lib/products";

// Anchor targets (#products, #contact…) live on the homepage, so links built on
// other routes need the "/" prefix while homepage links stay plain anchors.
function useHomeHref() {
  const pathname = useRouterState({ select: s => s.location.pathname });
  return (hash: string) => (pathname === "/" ? `#${hash}` : `/#${hash}`);
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const href = useHomeHref();

  return (
    <header className="site-header">
      <Link
        className="brand"
        to="/"
        aria-label="AfyaGold home"
        onClick={() => setMenuOpen(false)}
      >
        <img
          className="brand__logo"
          src="/assets/afyagold-logo.jpg"
          alt="AfyaGold Distributors Kenya logo"
          width="36"
          height="36"
        />
        <span className="brand__name">
          Afya<span>Gold</span>
        </span>
      </Link>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>

      <nav
        className={`main-nav${menuOpen ? " main-nav--open" : ""}`}
        aria-label="Main navigation"
      >
        <Link to="/products" onClick={() => setMenuOpen(false)}>
          Products
        </Link>
        <a href={href("who-we-serve")} onClick={() => setMenuOpen(false)}>
          Who we serve
        </a>
        <a href={href("about")} onClick={() => setMenuOpen(false)}>
          About
        </a>
        <a
          className="nav-cta"
          href={href("contact")}
          onClick={() => setMenuOpen(false)}
        >
          Get in touch
        </a>
      </nav>
    </header>
  );
}

export function ClosingNote() {
  return (
    <section className="closing-note" aria-label="Brand sign-off">
      <span className="closing-note__leaf" aria-hidden="true">✦</span>
      <p>Good farms are built one thoughtful choice at a time.</p>
      <span className="closing-note__leaf" aria-hidden="true">✦</span>
    </section>
  );
}

export function SiteFooter() {
  const href = useHomeHref();

  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="site-footer__main">
        <Link className="brand" to="/" aria-label="AfyaGold home">
          <img
            className="brand__logo"
            src="/assets/afyagold-logo.jpg"
            alt=""
            width="36"
            height="36"
          />
          <span className="brand__name">
            Afya<span>Gold</span>
          </span>
        </Link>
        <p>Livestock nutrition for everyday farm life in Kenya.</p>
        <div className="site-footer__contact">
          <a href="tel:+254719829299" aria-label="Call AfyaGold">
            <Phone size={14} aria-hidden="true" /> +254 719 829 299
          </a>
          <a href={whatsappHref} target="_blank" rel="noreferrer" aria-label="WhatsApp AfyaGold">
            <MessageCircle size={14} aria-hidden="true" /> WhatsApp
          </a>
          <a
            href="https://vm.tiktok.com/ZS9m1PwA3R8U1-RKjHm/"
            target="_blank"
            rel="noreferrer"
            aria-label="AfyaGold on TikTok"
          >
            <ArrowRight size={14} aria-hidden="true" /> TikTok
          </a>
        </div>
      </div>

      <div className="site-footer__links">
        <span>Explore</span>
        <Link to="/products">Our products</Link>
        {products.map(product => (
          <Link key={product.id} to="/products/$slug" params={{ slug: product.id }}>
            {product.name}
          </Link>
        ))}
        <a href={href("who-we-serve")}>Who we serve</a>
        <a href={href("about")}>About AfyaGold</a>
      </div>

      <div className="site-footer__links">
        <span>Contact</span>
        <a href={whatsappHref} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
        <a href={href("contact")}>Pricing enquiry</a>
      </div>

      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} AfyaGold Distributors Kenya</span>
        <span>Made for Kenyan farm life</span>
      </div>
    </footer>
  );
}
