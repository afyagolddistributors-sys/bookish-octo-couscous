import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  ChevronDown,
  MessageCircle,
  Milk,
  PackageCheck,
  Sprout,
  Wheat,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { sendInquiryNotification } from "@/lib/inquiry-notification.functions";
import { inquirySchema } from "@/lib/inquiry-schema";
import { ClosingNote, SiteFooter, SiteHeader } from "@/components/site-chrome";
import { ProductCard } from "@/components/product-card";
import { galleryImages, products, whatsappHref } from "@/lib/products";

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

  return (
    <main className="site-shell">
      <SiteHeader />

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
            <Link className="text-link" to="/products">
              Explore our products <ArrowDownRight size={17} aria-hidden="true" />
            </Link>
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

      <section className="products-section section-pad" id="products">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow__rule" /> GET TO KNOW THE RANGE</div>
            <h2>Nutrition for the<br /><em>work you do.</em></h2>
          </div>
          <p>Discover a closer look at AfyaGold products. Have a question about a product? We’re happy to help you find the right information.</p>
        </div>

        <div className="product-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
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
              <a href={`${whatsappHref}&text=Hello%20AfyaGold%2C%20I%20keep%20livestock%20and%20would%20like%20to%20learn%20about%20your%20products.`} target="_blank" rel="noreferrer">Ask a question <ArrowDownRight size={16} aria-hidden="true" /></a>
            </article>
            <article className="audience-card audience-card--gold">
              <div className="audience-card__number">02 / THE TRADE</div>
              <div className="audience-card__icon"><PackageCheck size={23} strokeWidth={1.6} aria-hidden="true" /></div>
              <h3>For retailers &amp; partners</h3>
              <p>Interested in stocking or buying in bulk? Start a conversation about wholesale pricing.</p>
              <a href={`${whatsappHref}&text=Hello%20AfyaGold%2C%20I%27m%20interested%20in%20wholesale%20or%20retail%20partnership%20information.`} target="_blank" rel="noreferrer">Explore wholesale <ArrowDownRight size={16} aria-hidden="true" /></a>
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
              <ArrowDownRight className="contact-whatsapp__arrow" size={18} aria-hidden="true" />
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

      <ClosingNote />
      <SiteFooter />
    </main>
  );
}
