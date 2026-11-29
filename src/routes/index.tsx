import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, CalendarDays, ShieldCheck, Stethoscope, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroPhone } from "@/components/hero-phone";
import { ProductCard } from "@/components/product-card";
import { BOOKING_URL, SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PRODUCTS } from "@/data/products";
import clinicLogo from "@/assets/virtual-clinic-logo.webp";

const FEATURED_PRODUCT_IDS = [
  "nad-cell-regenerator",
  "glutathione-elite",
  "neuro-mag-magnesium-l-threonate",
];
const FEATURED_PRODUCTS = FEATURED_PRODUCT_IDS.map((id) =>
  PRODUCTS.find((p) => p.id === id),
).filter((p): p is (typeof PRODUCTS)[number] => Boolean(p));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Virtual Clinic LLC - Expert Care, Anywhere" },
      {
        name: "description",
        content:
          "Book premium virtual care and explore clinician-curated wellness products from The Virtual Clinic LLC.",
      },
      { property: "og:title", content: "The Virtual Clinic LLC - Expert Care, Anywhere" },
      { property: "og:description", content: "Bespoke digital medicine, thoughtfully delivered." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="clinic-site">
      <SiteHeader sectionArrows />

      <main>
        <section className="hero-viewport" id="luxury-hero">
          <div className="hero-text-overlay">
            <p className="eyebrow">The Virtual Clinic LLC</p>
            <h1>
              The
              <br />
              Virtual
              <br />
              Clinic
            </h1>
            <p className="hero-subhead">
              A private, modern path to feeling well - wherever you are.
            </p>
            <div className="hero-actions">
              <Button asChild className="gold-button">
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                  Book a session <ArrowRight />
                </a>
              </Button>
              <Button asChild variant="outline" className="quiet-button">
                <Link to="/shop">
                  Visit the shop <Store />
                </Link>
              </Button>
            </div>
          </div>
          <div className="phone-stage">
            <div className="phone-animation-layer">
              <HeroPhone />
            </div>
          </div>
          <a className="scroll-cue" href="#care">
            <span>Explore care</span>
            <ArrowDown />
          </a>
        </section>

        <section className="care-section" id="care">
          <div className="section-kicker">
            <span>01</span>
            <p>Personalized virtual care</p>
          </div>
          <div className="care-grid">
            <div>
              <p className="eyebrow">Uncompromised wellness</p>
              <h2>Care designed around your whole life.</h2>
            </div>
            <div className="care-copy">
              <p>
                Connect with thoughtful, private care from the comfort of home. Your appointment
                begins with you - not a waiting room.
              </p>
              <div className="care-points">
                <span>
                  <Stethoscope /> Clinician-led support
                </span>
                <span>
                  <ShieldCheck /> Private and convenient
                </span>
              </div>
              <Button asChild className="gold-button">
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                  Reserve your visit <CalendarDays />
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section className="dispensary-section" id="dispensary">
          <div className="section-heading">
            <div>
              <p className="eyebrow">The virtual dispensary</p>
              <h2>
                Curated support,
                <br />
                chosen with intention.
              </h2>
            </div>
            <p>
              Explore products selected to complement your care. Each product opens on its maker's
              website, where you complete your purchase.
            </p>
          </div>
          <div className="product-grid shop-grid">
            {FEATURED_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="dispensary-more">
            <Button asChild className="gold-button">
              <Link to="/shop">
                Shop all {PRODUCTS.length} products <ArrowRight />
              </Link>
            </Button>
          </div>
        </section>

        <section className="booking-section" id="booking">
          <img src={clinicLogo} alt="The Virtual Clinic LLC - Expert Care, Anywhere" />
          <div>
            <p className="eyebrow">Your next step</p>
            <h2>
              Expert care.
              <br />
              Anywhere.
            </h2>
            <p>Choose a time that works for you and continue securely in Practice Better.</p>
            <Button asChild className="gold-button">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Book with Practice Better <ArrowRight />
              </a>
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
