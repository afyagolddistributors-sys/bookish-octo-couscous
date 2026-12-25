import { useState, useCallback, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Menu,
  MessageCircle,
  Milk,
  PackageCheck,
  Sprout,
  Wheat,
  X,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { sendInquiryNotification } from "@/lib/inquiry-notification.functions";
import { inquirySchema } from "@/lib/inquiry-schema";

const whatsappNumber = "254719829299";
const whatsappHref = `https://wa.me/${whatsappNumber}?text=Hello%20AfyaGold%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20products.`;

// Product image sets – served from public/assets/
const maziwaImages = [
  { src: "/assets/maziwa-mix-field.jpg",   alt: "AfyaGold Maziwa Mix tub on wooden crate in a lush dairy farm field" },
  { src: "/assets/maziwa-mix-promo.jpg",   alt: "Revolutionize Your Dairy Farm – Afya Gold Maziwa Mix promo" },
  { src: "/assets/maziwa-mix-trusted.jpg", alt: "Trusted by Farmers Across Kenya – Maziwa Mix banner" },
  { src: "/assets/maziwa-mix-closeup.jpg", alt: "AfyaGold Maziwa Mix 10 kg tub close-up showing label" },
  { src: "/assets/maziwa-mix-sizes.jpg",   alt: "AfyaGold Maziwa Mix available in 1 kg and 2 kg sizes" },
];

const supalickImages = [
  { src: "/assets/both-products.jpg",   alt: "AfyaGold Maziwa Mix and Supalick products side by side" },
  { src: "/assets/supalick-bag.jpg",    alt: "AfyaGold Supalick orange bag – Complete Mineral Supplement For Fast Growth" },
  { src: "/assets/supalick-nyama.jpg",  alt: "AfyaGold Nyama Supalick 50 kg bag – For Speedy Growth" },
  { src: "/assets/stocklick-cow.jpg",   alt: "Healthy dairy cow walking in a paddock with AfyaGold Stocklick products" },
];

// Gallery strip images (social-proof / brand photos)
const galleryImages = [
  { src: "/assets/maziwa-mix-field.jpg",   alt: "Maziwa Mix on farm" },
  { src: "/assets/maziwa-mix-trusted.jpg", alt: "Trusted by farmers" },
  { src: "/assets/both-products.jpg",      alt: "Full AfyaGold range" },
  { src: "/assets/stocklick-cow.jpg",      alt: "Healthy herd" },
  { src: "/assets/supalick-nyama.jpg",     alt: "Supalick Nyama" },
  { src: "/assets/afyagold-logo.jpg",      alt: "AfyaGold brand" },
];

function ProductGallery({ images }: { images: { src: string; alt: string }[] }) {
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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AfyaGold Distributors Kenya | Nutrition for livestock" },
      {
        name: "description",
        content:
          "Discover AfyaGold dairy mineral and livestock growth supplements. Browse products, request pricing and talk with the team on WhatsApp.",
      },
      { property: "og:title", content: "AfyaGold Distributors Kenya" },
      {
        property: "og:description",
        content: "Livestock nutrition for Kenyan farms, families and wholesale partners.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState<"idle" | "sending" | "success" | "saved">("idle");
  const [formError, setFormError] = useState("");
  const notifyOwner = sendInquiryNotification;

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    const form = event.currentTarget;
    const values = inquirySchema.safeParse(Object.fromEntries(new FormData(form).entries()));
    if (!values.success) {
      setFormError(values.error.issues[0]?.message ?? "Please check the information and try again.");
      return;
    }
    if (values.data.website) return;

    setFormState("sending");
    const submissionId = crypto.randomUUID();
    const submission = {
      id: submissionId,
      name: values.data.name,
      phone: values.data.phone,
      email: values.data.email || null,
      audience: values.data.audience,
      product_interest: values.data.product_interest,
      message: values.data.message,
    };

    const { error } = await supabase.from("contact_submissions").insert(submission);
    if (error) {
      setFormState("idle");
      setFormError("We couldn't send that request just now. Please try WhatsApp instead.");
      return;
    }

    try {
      const notification = await notifyOwner({
        data: { ...submission, email: submission.email ?? "" },
      });
      setFormState(notification.sent ? "success" : "saved");
    } catch {
      setFormState("saved");
    }
    form.reset();
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <main className="site-shell">
      <div className="announcement-bar">
        <Sprout aria-hidden="true" size={15} strokeWidth={2} />
        <span>Livestock nutrition made for everyday farm life</span>
        <span className="announcement-bar__dot" aria-hidden="true">·</span>
        <span>Kenya</span>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="AfyaGold home" onClick={closeMenu}>
          <img className="brand__symbol" src="/favicon.svg" alt="" />
          <span className="brand__name">Afya<span>Gold</span></span>
          <span className="brand__descriptor">DISTRIBUTORS · KENYA</span>
        </a>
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
          <a href="#products" onClick={closeMenu}>Our products</a>
          <a href="#who-we-serve" onClick={closeMenu}>Who we serve</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Get in touch</a>
        </nav>
      </header>

      <section className="hero-section" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow__rule" /> GOOD NUTRITION. GOOD FARMING.</div>
          <h1>Better nourishment<br className="hero-break" /> for <em>stronger herds.</em></h1>
          <p className="hero-copy__intro">
            Meet livestock nutrition made with Kenyan farms in mind. Explore the AfyaGold range for dairy and growing animals.
          </p>
          <div className="hero-actions">
            <a className="button button--primary" href={whatsappHref} target="_blank" rel="noreferrer">
              <MessageCircle size={18} aria-hidden="true" /> Chat with us on WhatsApp
            </a>
            <a className="text-link" href="#products">
              Explore our products <ArrowDownRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-assurance">
            <span className="assurance-mark"><Check size={14} aria-hidden="true" /></span>
            <span>For livestock keepers, shoppers &amp; stockists</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual__sun" aria-hidden="true" />
          <div className="hero-image-frame">
            <img
              className="hero-image"
              src="/assets/maziwa-mix-field.jpg"
              alt="AfyaGold Maziwa Mix dairy mineral supplement on a Kenyan farm"
              fetchPriority="high"
            />
          </div>
          <div className="hero-stamp">
            <div className="hero-stamp__icon"><Wheat size={22} strokeWidth={1.6} aria-hidden="true" /></div>
            <span>Made for farm life</span>
            <small>Across Kenya</small>
          </div>
          <div className="hero-note"><span className="hero-note__spark">✳</span> A range to explore</div>
        </div>
      </section>

      <div className="benefit-strip" aria-label="AfyaGold product range">
        <div className="benefit-strip__item"><Milk size={20} aria-hidden="true" /><span>Dairy nutrition</span></div>
        <span className="benefit-strip__divider" aria-hidden="true" />
        <div className="benefit-strip__item"><Sprout size={20} aria-hidden="true" /><span>Livestock minerals</span></div>
        <span className="benefit-strip__divider" aria-hidden="true" />
        <div className="benefit-strip__item"><PackageCheck size={20} aria-hidden="true" /><span>Retail &amp; wholesale enquiries</span></div>
      </div>

      <div className="photo-strip" aria-label="AfyaGold product photos">
        {galleryImages.map((img, i) => (
          <div key={i} className="photo-strip__item">
            <img src={img.src} alt={img.alt} loading="lazy" />
          </div>
        ))}
      </div>

      <section className="products-section section-pad" id="products">        <div className="section-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow__rule" /> GET TO KNOW THE RANGE</div>
            <h2>Nutrition for the<br /><em>work you do.</em></h2>
          </div>
          <p>Discover a closer look at AfyaGold products. Have a question about a product? We’re happy to help you find the right information.</p>
        </div>

        <div className="product-grid">
          <article className="product-card product-card--mix">
            <ProductGallery images={maziwaImages} />
            <div className="product-card__body">
              <div className="product-card__eyebrow">DAIRY RANGE</div>
              <div className="product-card__title-row">
                <h3>Maziwa Mix</h3>
                <a className="circle-link" href={`${whatsappHref}&text=Hello%20AfyaGold%2C%20I%27m%20interested%20in%20Maziwa%20Mix.`} target="_blank" rel="noreferrer" aria-label="Ask about Maziwa Mix">
                  <ArrowRight size={19} aria-hidden="true" />
                </a>
              </div>
              <p>Dairy mineral supplement with added vitamins for high-yielding dairy cattle.</p>
              <a className="product-card__link" href={`${whatsappHref}&text=Hello%20AfyaGold%2C%20please%20tell%20me%20about%20Maziwa%20Mix.`} target="_blank" rel="noreferrer">
                Ask about this product <ChevronRight size={15} aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="product-card product-card--supalick">
            <ProductGallery images={supalickImages} />
            <div className="product-card__body">
              <div className="product-card__eyebrow">LIVESTOCK RANGE</div>
              <div className="product-card__title-row">
                <h3>Supalick</h3>
                <a className="circle-link" href={`${whatsappHref}&text=Hello%20AfyaGold%2C%20I%27m%20interested%20in%20Supalick.`} target="_blank" rel="noreferrer" aria-label="Ask about Supalick">
                  <ArrowRight size={19} aria-hidden="true" />
                </a>
              </div>
              <p>A complete mineral supplement presented for growing and finishing livestock.</p>
              <a className="product-card__link" href={`${whatsappHref}&text=Hello%20AfyaGold%2C%20please%20tell%20me%20about%20Supalick.`} target="_blank" rel="noreferrer">
                Ask about this product <ChevronRight size={15} aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
        <div className="products-footnote"><span aria-hidden="true">✳</span> For product directions, follow the product label or ask AfyaGold for guidance.</div>
      </section>

      <section className="audience-section" id="who-we-serve">
        <div className="audience-section__inner">
          <div className="audience-intro">
            <div className="eyebrow eyebrow--light"><span className="eyebrow__rule" /> HERE TO HELP YOU CONNECT</div>
            <h2>For the hands<br />that <em>feed Kenya.</em></h2>
            <p>Whether you care for animals or serve the people who do, we’re here to help you learn more about the range.</p>
            <a className="button button--light" href={whatsappHref} target="_blank" rel="noreferrer">
              <MessageCircle size={18} aria-hidden="true" /> Start a conversation
            </a>
          </div>
          <div className="audience-cards">
            <article className="audience-card">
              <div className="audience-card__number">01 / THE FARM</div>
              <div className="audience-card__icon"><Sprout size={23} strokeWidth={1.6} aria-hidden="true" /></div>
              <h3>For livestock keepers</h3>
              <p>Explore the products and ask the team about the nutrition options shown on the label.</p>
              <a href={`${whatsappHref}&text=Hello%20AfyaGold%2C%20I%20keep%20livestock%20and%20would%20like%20to%20learn%20about%20your%20products.`} target="_blank" rel="noreferrer">Ask a question <ArrowRight size={16} aria-hidden="true" /></a>
            </article>
            <article className="audience-card audience-card--gold">
              <div className="audience-card__number">02 / THE TRADE</div>
              <div className="audience-card__icon"><PackageCheck size={23} strokeWidth={1.6} aria-hidden="true" /></div>
              <h3>For retailers &amp; partners</h3>
              <p>Interested in stocking or buying in bulk? Start a conversation about wholesale pricing.</p>
              <a href={`${whatsappHref}&text=Hello%20AfyaGold%2C%20I%27m%20interested%20in%20wholesale%20or%20retail%20partnership%20information.`} target="_blank" rel="noreferrer">Explore wholesale <ArrowRight size={16} aria-hidden="true" /></a>
            </article>
          </div>
        </div>
      </section>

      <section className="about-section section-pad" id="about">
        <div className="about-illustration" aria-hidden="true">
          <div className="about-illustration__orb" />
          <div className="about-illustration__line about-illustration__line--one" />
          <div className="about-illustration__line about-illustration__line--two" />
          <Sprout className="about-illustration__sprout" size={78} strokeWidth={1.1} />
          <span className="about-illustration__label">GROW WITH CARE</span>
        </div>
        <div className="about-copy">
          <div className="eyebrow"><span className="eyebrow__rule" /> A LITTLE ABOUT US</div>
          <h2>Rooted in the<br /><em>everyday.</em></h2>
          <p>AfyaGold Distributors Kenya brings livestock nutrition products closer to the farmers, families and businesses who need them.</p>
          <p>We believe good conversations are part of good service. Ask us about a product, learn what the label says, or find out how to start a wholesale enquiry.</p>
          <a className="text-link" href="#contact">Get to know the team <ArrowDownRight size={17} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-section__inner">
          <div className="contact-copy">
            <div className="eyebrow"><span className="eyebrow__rule" /> LET’S TALK</div>
            <h2>Good questions<br /><em>start here.</em></h2>
            <p>For shoppers, farm enquiries or wholesale pricing, reach out in the way that works for you.</p>
            <a className="contact-whatsapp" href={whatsappHref} target="_blank" rel="noreferrer">
              <span className="contact-whatsapp__icon"><MessageCircle size={19} aria-hidden="true" /></span>
              <span><small>WHATSAPP US</small><strong>+254 719 829 299</strong></span>
              <ArrowRight className="contact-whatsapp__arrow" size={18} aria-hidden="true" />
            </a>
            <div className="contact-copy__note"><span className="status-dot" /> Direct line to AfyaGold</div>
          </div>

          <form className="inquiry-form" onSubmit={submitInquiry} noValidate>
            <div className="inquiry-form__heading">
              <span>OR SEND A PRICING ENQUIRY</span>
              <h3>Tell us what you need.</h3>
              <p>Share a few details and the AfyaGold team will get back to you.</p>
            </div>
            <div className="form-grid">
              <label className="form-field">
                <span>Your name <span aria-hidden="true">*</span></span>
                <input name="name" autoComplete="name" maxLength={100} placeholder="e.g. Wanjiku" required />
              </label>
              <label className="form-field">
                <span>Phone number <span aria-hidden="true">*</span></span>
                <input name="phone" type="tel" autoComplete="tel" maxLength={25} placeholder="e.g. +254 7xx xxx xxx" required />
              </label>
              <label className="form-field form-field--full">
                <span>Email address <small>(optional)</small></span>
                <input name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" />
              </label>
              <label className="form-field">
                <span>I’m a <span aria-hidden="true">*</span></span>
                <span className="select-wrap">
                  <select name="audience" defaultValue="farm" required>
                    <option value="farm">Farmer / livestock keeper</option>
                    <option value="shopper">Shopper</option>
                    <option value="wholesale">Retailer / wholesale partner</option>
                  </select>
                  <ChevronDown size={16} aria-hidden="true" />
                </span>
              </label>
              <label className="form-field">
                <span>Product interest <span aria-hidden="true">*</span></span>
                <span className="select-wrap">
                  <select name="product_interest" defaultValue="Maziwa Mix" required>
                    <option value="Maziwa Mix">Maziwa Mix</option>
                    <option value="Supalick">Supalick</option>
                    <option value="Wholesale / bulk">Wholesale / bulk</option>
                    <option value="General product enquiry">General product enquiry</option>
                  </select>
                  <ChevronDown size={16} aria-hidden="true" />
                </span>
              </label>
              <label className="form-field form-field--full">
                <span>How can we help? <span aria-hidden="true">*</span></span>
                <textarea name="message" rows={3} maxLength={1000} placeholder="Tell us what you’re looking for..." required />
              </label>
              <label className="form-honey" aria-hidden="true" tabIndex={-1}>
                <span>Leave this field empty</span><input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <div className="form-foot">
              <p>Your details will only be used to respond to this enquiry.</p>
              <button className="button button--primary form-submit" type="submit" disabled={formState === "sending"}>
                {formState === "sending" ? "Sending…" : "Send enquiry"}
                {formState === "sending" ? <span className="submit-spinner" aria-hidden="true" /> : <ArrowRight size={17} aria-hidden="true" />}
              </button>
            </div>
            {formError && <p className="form-message form-message--error" role="alert">{formError}</p>}
            {formState === "success" && <p className="form-message form-message--success" role="status">Thank you — your enquiry is in. The AfyaGold team has been notified.</p>}
            {formState === "saved" && <p className="form-message form-message--success" role="status">Thank you — your enquiry is saved. For a direct conversation, message us on WhatsApp.</p>}
          </form>
        </div>
      </section>

      <section className="closing-note">
        <span className="closing-note__leaf" aria-hidden="true">✳</span>
        <p>Good farms are built one thoughtful choice at a time.</p>
        <span className="closing-note__leaf" aria-hidden="true">✳</span>
      </section>

      <footer className="site-footer">
        <div className="site-footer__main">
          <a className="brand brand--footer" href="#home">
            <img className="brand__symbol" src="/favicon.svg" alt="" />
            <span className="brand__name">Afya<span>Gold</span></span>
          </a>
          <p>Livestock nutrition for everyday farm life.</p>
          <a className="site-footer__social" href="https://vm.tiktok.com/ZS9m1PwA3R8U1-RKjHm/" target="_blank" rel="noreferrer">Follow AfyaGold on TikTok <ArrowRight size={14} aria-hidden="true" /></a>
        </div>
        <div className="site-footer__links">
          <span>EXPLORE</span>
          <a href="#products">Our products</a>
          <a href="#who-we-serve">Who we serve</a>
          <a href="#about">About AfyaGold</a>
        </div>
        <div className="site-footer__links site-footer__links--contact">
          <span>GET IN TOUCH</span>
          <a href={whatsappHref} target="_blank" rel="noreferrer">WhatsApp</a>
          <a href="#contact">Pricing enquiry</a>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} AfyaGold Distributors Kenya</span>
          <span>Made with care for Kenyan farm life <span aria-hidden="true">✳</span></span>
        </div>
      </footer>
    </main>
  );
}
