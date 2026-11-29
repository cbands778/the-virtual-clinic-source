import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Info, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { BOOKING_URL, SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { DEPARTMENT, PRODUCTS, activeCategories, type ProductCategoryId } from "@/data/products";

type ShopSearch = { category?: ProductCategoryId };

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): ShopSearch => {
    const category = search["category"];
    return activeCategories().some((c) => c.id === category)
      ? { category: category as ProductCategoryId }
      : {};
  },
  head: () => ({
    meta: [
      { title: "Shop - The Virtual Clinic LLC" },
      {
        name: "description",
        content:
          "Shop clinician-curated supplements selected by The Virtual Clinic LLC. Purchases are completed on each product's own website.",
      },
      { property: "og:title", content: "Shop - The Virtual Clinic LLC" },
      {
        property: "og:description",
        content: "Clinician-curated supplements, selected with intention.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const { category } = Route.useSearch();
  const navigate = useNavigate({ from: "/shop" });
  const categories = activeCategories();
  const visible = category ? PRODUCTS.filter((p) => p.category === category) : PRODUCTS;
  const activeLabel = categories.find((c) => c.id === category)?.label ?? "All products";

  const select = (id?: ProductCategoryId) =>
    void navigate({ search: id ? { category: id } : {}, replace: true, resetScroll: false });

  return (
    <div className="clinic-site">
      <SiteHeader />
      <main className="shop-page">
        <section className="shop-hero" aria-labelledby="shop-title">
          <p className="eyebrow">The Virtual Clinic Shop</p>
          <h1 id="shop-title">
            Shop the
            <br />
            dispensary.
          </h1>
          <p>
            A clinician-curated selection of supplements to complement your care. Each product opens
            on its maker's website, where you can review full details and complete your purchase.
          </p>
        </section>

        <section className="shop-catalog" aria-labelledby="catalog-title">
          <div className="shop-toolbar">
            <div>
              <p className="section-kicker-inline">{DEPARTMENT}</p>
              <h2 id="catalog-title">{activeLabel}</h2>
            </div>
            <p className="shop-count" aria-live="polite">
              {visible.length} {visible.length === 1 ? "product" : "products"}
            </p>
          </div>

          {categories.length > 1 && (
            <div className="shop-filters" role="group" aria-label="Filter by category">
              <button
                type="button"
                className="shop-filter"
                aria-pressed={!category}
                onClick={() => select()}
              >
                All <span>{PRODUCTS.length}</span>
              </button>
              {categories.map((c) => (
                <button
                  type="button"
                  key={c.id}
                  className="shop-filter"
                  aria-pressed={category === c.id}
                  onClick={() => select(c.id)}
                >
                  {c.label} <span>{PRODUCTS.filter((p) => p.category === c.id).length}</span>
                </button>
              ))}
            </div>
          )}

          <div className="shop-grid">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <p className="shop-note">
            <Info aria-hidden="true" />
            <span>
              Products are sold and shipped by their makers. Prices, availability and full product
              information are listed on each product's page. Talk with your clinician before
              starting a new supplement.
            </span>
          </p>
        </section>

        <section className="shop-cta" aria-labelledby="shop-cta-title">
          <Stethoscope aria-hidden="true" />
          <div>
            <h2 id="shop-cta-title">Not sure where to start?</h2>
            <p>Book a visit and we'll help you choose what fits your care plan.</p>
          </div>
          <Button asChild className="gold-button">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Book a session <ArrowRight />
            </a>
          </Button>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
