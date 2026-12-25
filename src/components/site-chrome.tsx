import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Menu, MessageCircle, Sprout, X } from "lucide-react";
import { whatsappHref } from "@/lib/products";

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
    <>
      <div className="announcement-bar">
        <Sprout aria-hidden="true" size={15} strokeWidth={2} />
        <span>Livestock nutrition made for everyday farm life</span>
        <span className="announcement-bar__dot" aria-hidden="true">·</span>
        <span>Kenya</span>
      </div>

      <header className="site-header">
        <Link className="brand" to="/" aria-label="AfyaGold home" onClick={() => setMenuOpen(false)}>
          <img className="brand__symbol" src="/assets/afyagold-logo.jpg" alt="" width="34" height="34" />
          <span className="brand__name">Afya<span>Gold</span></span>
          <span className="brand__descriptor">DISTRIBUTORS · KENYA</span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav${menuOpen ? " main-nav--open" : ""}`} aria-label="Main navigation">
          <Link to="/products" onClick={() => setMenuOpen(false)}>Our products</Link>
          <a href={href("who-we-serve")} onClick={() => setMenuOpen(false)}>Who we serve</a>
          <a href={href("about")} onClick={() => setMenuOpen(false)}>About</a>
          <a className="nav-contact" href={href("contact")} onClick={() => setMenuOpen(false)}>Get in touch</a>
        </nav>
      </header>
    </>
  );
}

export function ClosingNote() {
  return (
    <section className="closing-note">
      <span className="closing-note__leaf" aria-hidden="true">✳</span>
      <p>Good farms are built one thoughtful choice at a time.</p>
      <span className="closing-note__leaf" aria-hidden="true">✳</span>
    </section>
  );
}

export function SiteFooter() {
  const href = useHomeHref();

  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <Link className="brand brand--footer" to="/">
          <img className="brand__symbol" src="/assets/afyagold-logo.jpg" alt="" width="34" height="34" />
          <span className="brand__name">Afya<span>Gold</span></span>
        </Link>
        <p>Livestock nutrition for everyday farm life.</p>
        <a className="site-footer__social" href="https://vm.tiktok.com/ZS9m1PwA3R8U1-RKjHm/" target="_blank" rel="noreferrer">Follow AfyaGold on TikTok <ArrowRight size={14} aria-hidden="true" /></a>
      </div>
      <div className="site-footer__links">
        <span>EXPLORE</span>
        <Link to="/products">Our products</Link>
        <a href={href("who-we-serve")}>Who we serve</a>
        <a href={href("about")}>About AfyaGold</a>
      </div>
      <div className="site-footer__links site-footer__links--contact">
        <span>GET IN TOUCH</span>
        <a href={whatsappHref} target="_blank" rel="noreferrer">WhatsApp</a>
        <a href={href("contact")}>Pricing enquiry</a>
      </div>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} AfyaGold Distributors Kenya</span>
        <span>Made with care for Kenyan farm life <span aria-hidden="true">✳</span></span>
      </div>
    </footer>
  );
}
