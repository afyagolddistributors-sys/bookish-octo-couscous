import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ChevronDown,
  MessageCircle,
  PackageCheck,
  Sprout,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { sendInquiryNotification } from "@/lib/inquiry-notification.functions";
import { inquirySchema } from "@/lib/inquiry-schema";
import { ClosingNote, SiteFooter, SiteHeader } from "@/components/site-chrome";
import { ProductCard } from "@/components/product-card";
import { heroImage, products, whatsappHref } from "@/lib/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AfyaGold Distributors Kenya | Livestock Nutrition" },
      {
        name: "description",
        content:
          "AfyaGold dairy mineral and livestock growth supplements for Kenyan farmers, retailers and stockists. Browse products and enquire on WhatsApp.",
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

      {/* ── Hero ── */}
      <section className="hero-section" id="home" aria-label="Introduction">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow__rule" aria-hidden="true" />
            Livestock nutrition · Kenya
          </div>
          <h1>
            Nourishment built<br className="hero-break" /> for stronger herds.
          </h1>
          <p className="hero-copy__intro">
            AfyaGold brings dairy and livestock mineral supplements to Kenyan
            farmers, retailers and stockists. Find the right product and talk
            to us directly on WhatsApp.
          </p>
          <div className="hero-actions">
            <a
              className="button button--primary"
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Chat on WhatsApp
            </a>
            <Link className="text-link" to="/products">
              Explore products <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-frame">
            <img
              className="hero-image"
              src={heroImage.src}
              alt={heroImage.alt}
              fetchPriority="high"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* ── Products ── */}
      <section className="products-section section-pad" id="products">
        <div className="section-heading">
          <div className="eyebrow">
            <span className="eyebrow__rule" aria-hidden="true" />
            The AfyaGold range
          </div>
          <h2>Nutrition for the work you do.</h2>
          <p>
            Maziwa Mix for dairy cattle and Supalick for growing livestock.
            Ask us about sizing, pricing or how to stock the range.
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

      {/* ── Audience ── */}
      <section className="audience-section" id="who-we-serve" aria-label="Who we serve">
        <div className="audience-section__inner">
          <div className="audience-intro">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow__rule" aria-hidden="true" />
              Here to help
            </div>
            <h2>For the hands that feed Kenya.</h2>
            <p>
              Whether you care for animals or serve the people who do, we are
              here to answer questions and help you find the right product.
            </p>
            <a
              className="button button--light"
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Start a conversation
            </a>
          </div>

          <div className="audience-cards">
            <article className="audience-card">
              <div className="audience-card__icon">
                <Sprout size={22} strokeWidth={1.6} aria-hidden="true" />
              </div>
              <h3>For livestock keepers</h3>
              <p>
                Explore the product range and ask the team about nutrition options
                listed on the label.
              </p>
              <a
                href={`${whatsappHref}&text=Hello%20AfyaGold%2C%20I%20keep%20livestock%20and%20would%20like%20to%20learn%20about%20your%20products.`}
                target="_blank"
                rel="noreferrer"
                aria-label="Ask a question about livestock nutrition on WhatsApp"
              >
                Ask a question <ArrowRight size={15} aria-hidden="true" />
              </a>
            </article>

            <article className="audience-card">
              <div className="audience-card__icon">
                <PackageCheck size={22} strokeWidth={1.6} aria-hidden="true" />
              </div>
              <h3>For retailers and stockists</h3>
              <p>
                Interested in stocking AfyaGold? Start a conversation about
                wholesale pricing and availability.
              </p>
              <a
                href={`${whatsappHref}&text=Hello%20AfyaGold%2C%20I%27m%20interested%20in%20wholesale%20or%20retail%20partnership%20information.`}
                target="_blank"
                rel="noreferrer"
                aria-label="Enquire about wholesale pricing on WhatsApp"
              >
                Explore wholesale <ArrowRight size={15} aria-hidden="true" />
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section className="about-section section-pad" id="about" aria-label="About AfyaGold">
        {/* Text-only panel — no clean farm or team photo available yet */}
        <div className="about-text-panel">
          <p>
            AfyaGold is distributed by Max Yield Gold, bringing livestock
            nutrition products closer to the farmers, families and businesses
            who need them across Kenya.
          </p>
          <p>
            We believe good conversations are part of good service. Ask us
            about a product, find out what the label says, or enquire about
            starting a wholesale account.
          </p>
        </div>
        <div className="about-copy">
          <div className="eyebrow">
            <span className="eyebrow__rule" aria-hidden="true" />
            About us
          </div>
          <h2>Rooted in everyday farm life.</h2>
          <p>
            From small-scale dairy keepers to wholesale retailers, AfyaGold
            products are made for the people who show up every day for their
            animals.
          </p>
          <p>
            Our team is easy to reach. If you have a question about a product
            or want to know more about the range, we are only a WhatsApp
            message away.
          </p>
          <a className="text-link" href="#contact" style={{ marginTop: "1.5rem", display: "inline-flex" }}>
            Get to know the team <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* ── Contact ── */}
      <section className="contact-section" id="contact" aria-label="Contact AfyaGold">
        <div className="contact-section__inner">
          <div className="contact-copy">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow__rule" aria-hidden="true" />
              Let's talk
            </div>
            <h2>Good questions start here.</h2>
            <p>
              For shoppers, farm enquiries or wholesale pricing, reach out in
              the way that works for you.
            </p>
            <a
              className="contact-whatsapp"
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              aria-label="Open WhatsApp to message AfyaGold at +254 719 829 299"
            >
              <span className="contact-whatsapp__icon">
                <MessageCircle size={18} aria-hidden="true" />
              </span>
              <span>
                <small>WhatsApp us</small>
                <strong>+254 719 829 299</strong>
              </span>
              <ArrowRight className="contact-whatsapp__arrow" size={17} aria-hidden="true" />
            </a>
            <div className="contact-copy__note">
              <span className="status-dot" aria-hidden="true" />
              Direct line to AfyaGold
            </div>
          </div>

          <form
            className="inquiry-form"
            onSubmit={submitInquiry}
            noValidate
            aria-label="Pricing enquiry form"
          >
            <div className="inquiry-form__heading">
              <h3>Send a pricing enquiry</h3>
              <p>Share a few details and the team will get back to you.</p>
            </div>

            <div className="form-grid">
              <label className="form-field">
                <span>Your name <span aria-hidden="true">*</span></span>
                <input
                  name="name"
                  autoComplete="name"
                  maxLength={100}
                  placeholder="e.g. Wanjiku"
                  required
                  aria-required="true"
                />
              </label>

              <label className="form-field">
                <span>Phone number <span aria-hidden="true">*</span></span>
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={25}
                  placeholder="+254 7xx xxx xxx"
                  required
                  aria-required="true"
                />
              </label>

              <label className="form-field form-field--full">
                <span>Email address <small>(optional)</small></span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  placeholder="you@example.com"
                />
              </label>

              <label className="form-field">
                <span>I am a <span aria-hidden="true">*</span></span>
                <span className="select-wrap">
                  <select name="audience" defaultValue="farm" required aria-required="true">
                    <option value="farm">Farmer / livestock keeper</option>
                    <option value="shopper">Shopper</option>
                    <option value="wholesale">Retailer / wholesale partner</option>
                  </select>
                  <ChevronDown size={15} aria-hidden="true" />
                </span>
              </label>

              <label className="form-field">
                <span>Product interest <span aria-hidden="true">*</span></span>
                <span className="select-wrap">
                  <select name="product_interest" defaultValue="Maziwa Mix" required aria-required="true">
                    <option value="Maziwa Mix">Maziwa Mix</option>
                    <option value="Supalick">Supalick</option>
                    <option value="Wholesale / bulk">Wholesale / bulk</option>
                    <option value="General product enquiry">General enquiry</option>
                  </select>
                  <ChevronDown size={15} aria-hidden="true" />
                </span>
              </label>

              <label className="form-field form-field--full">
                <span>How can we help? <span aria-hidden="true">*</span></span>
                <textarea
                  name="message"
                  rows={3}
                  maxLength={1000}
                  placeholder="Tell us what you are looking for…"
                  required
                  aria-required="true"
                />
              </label>

              {/* Honeypot — hidden from real users */}
              <label className="form-honey" aria-hidden="true" tabIndex={-1}>
                <span>Leave this field empty</span>
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="form-foot">
              <p>Your details will only be used to respond to this enquiry.</p>
              <button
                className="button button--primary form-submit"
                type="submit"
                disabled={formState === "sending"}
                aria-live="polite"
              >
                {formState === "sending" ? (
                  <>Sending… <span className="submit-spinner" aria-hidden="true" /></>
                ) : (
                  <>Send enquiry <ArrowRight size={16} aria-hidden="true" /></>
                )}
              </button>
            </div>

            {formError && (
              <p className="form-message form-message--error" role="alert">
                {formError}
              </p>
            )}
            {formState === "success" && (
              <p className="form-message form-message--success" role="status">
                Your enquiry is in — the AfyaGold team has been notified.
              </p>
            )}
            {formState === "saved" && (
              <p className="form-message form-message--success" role="status">
                Your enquiry has been saved. For a faster reply, message us on WhatsApp.
              </p>
            )}
          </form>
        </div>
      </section>

      <ClosingNote />
      <SiteFooter />
    </main>
  );
}
