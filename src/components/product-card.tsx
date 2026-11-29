import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { categoryLabel, type Product } from "@/data/products";

function retailerHost(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return undefined;
  }
}

/** Shown when a product has no image (or its image fails to load). */
function LabelTile({ product }: { product: Product }) {
  return (
    <div className="product-label-tile" aria-hidden="true">
      <span className="product-label-brand">{product.brand}</span>
      <span className="product-label-name">{product.name}</span>
      <span className="product-label-rule" />
      <span className="product-label-dept">{product.department}</span>
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const [imageFailed, setImageFailed] = useState(false);
  const host = retailerHost(product.url);
  const showImage = Boolean(product.image) && !imageFailed;
  const showFocus =
    product.focus &&
    !product.name.toLowerCase().includes(product.focus.toLowerCase()) &&
    product.focus.toLowerCase() !== categoryLabel(product.category).toLowerCase();

  return (
    <article className="shop-card">
      <a
        href={product.url}
        target="_blank"
        rel="noopener noreferrer"
        className="shop-card-media"
        tabIndex={-1}
        aria-hidden="true"
      >
        {showImage ? (
          <img src={product.image} alt="" loading="lazy" onError={() => setImageFailed(true)} />
        ) : (
          <LabelTile product={product} />
        )}
      </a>
      <div className="shop-card-body">
        <p className="shop-card-meta">
          <span>{product.brand}</span>
          <span>{categoryLabel(product.category)}</span>
        </p>
        <h3>{product.name}</h3>
        {showFocus && <p className="shop-card-focus">{product.focus}</p>}
        {product.description && <p className="shop-card-description">{product.description}</p>}
        <div className="shop-card-footer">
          {product.price ? <span className="shop-card-price">{product.price}</span> : <span />}
          <a
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            className="shop-card-button"
            aria-label={`Shop ${product.name} on ${host ?? "the retailer's website"} (opens in a new tab)`}
          >
            Shop now <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        {host && <p className="shop-card-host">Sold on {host}</p>}
      </div>
    </article>
  );
}
