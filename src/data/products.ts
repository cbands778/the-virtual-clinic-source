/**
 * Shop product catalog.
 *
 * Every product links out to the retailer's own website, where the visitor
 * completes their purchase. There is no cart or checkout on this site.
 *
 * To add a product: append an entry to PRODUCTS. To add a new filter group,
 * add it to CATEGORIES first. Categories with no products are hidden.
 *
 * Fields:
 *  - url:         the exact external product URL. Copy it verbatim, including
 *                 any affiliate/tracking parameters. It is never rewritten.
 *  - name:        the product name as the retailer lists it.
 *  - brand:       the maker / retailer.
 *  - category:    one of the CATEGORIES ids, used for filtering.
 *  - focus:       optional short label describing what the product is for.
 *  - description: optional short description. Leave undefined rather than
 *                 guessing; the card simply omits it.
 *  - image:       optional image path (e.g. "/products/glutathione.jpg" in
 *                 /public) or full URL. When missing, the card shows a
 *                 branded label tile instead of a broken image.
 *  - price:       optional display price, e.g. "$42.00". Omit if unknown.
 */

export type ProductCategoryId =
  "longevity" | "essential-vitamins" | "antioxidant" | "thyroid" | "cognitive";

export interface ProductCategory {
  id: ProductCategoryId;
  label: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  department: string;
  category: ProductCategoryId;
  focus?: string;
  description?: string;
  image?: string;
  price?: string;
  url: string;
}

export const DEPARTMENT = "Supplements & Nutrition";

export const CATEGORIES: ProductCategory[] = [
  { id: "longevity", label: "Longevity & Cellular Health" },
  { id: "essential-vitamins", label: "Essential Vitamins" },
  { id: "antioxidant", label: "Antioxidant Support" },
  { id: "thyroid", label: "Thyroid Support" },
  { id: "cognitive", label: "Brain & Cognitive Health" },
];

// Source: "Life Extensions Products" document supplied by The Virtual Clinic.
export const PRODUCTS: Product[] = [
  {
    id: "glutathione-elite",
    name: "Glutathione Elite",
    brand: "Life Extension",
    department: DEPARTMENT,
    category: "antioxidant",
    focus: "Glutathione",
    image: "https://www.lifeextension.com/-/media/lifeextension/products/large/02570.png",
    url: "https://www.lifeextension.com/vitamins-supplements/item02570/glutathione-elite",
  },
  {
    id: "thyroid-support-complex",
    name: "Thyroid Support Complex",
    brand: "Life Extension",
    department: DEPARTMENT,
    category: "thyroid",
    focus: "Thyroid support",
    image: "https://www.lifeextension.com/-/media/lifeextension/products/large/02003.png",
    url: "https://www.lifeextension.com/vitamins-supplements/item02003/triple-action-thyroid",
  },
  {
    id: "super-vitamin-e",
    name: "Super Vitamin E",
    brand: "Life Extension",
    department: DEPARTMENT,
    category: "essential-vitamins",
    focus: "Vitamin E",
    image: "https://www.lifeextension.com/-/media/lifeextension/products/large/01863.png",
    url: "https://www.lifeextension.com/vitamins-supplements/item01863/super-vitamin-e",
  },
  {
    id: "biological-aging-defense",
    name: "Biological Aging Defense",
    brand: "Life Extension",
    department: DEPARTMENT,
    category: "longevity",
    focus: "Anti-aging · telomere support",
    image: "https://www.lifeextension.com/-/media/lifeextension/products/large/02548.png",
    url: "https://www.lifeextension.com/vitamins-supplements/item02548/biological-aging-defense",
  },
  {
    id: "nad-cell-regenerator",
    name: "NAD+ Cell Regenerator",
    brand: "Life Extension",
    department: DEPARTMENT,
    category: "longevity",
    focus: "NAD+",
    image: "https://www.lifeextension.com/-/media/lifeextension/products/large/02344.png",
    url: "https://www.lifeextension.com/vitamins-supplements/item02344/nad-cell-regenerator",
  },
  {
    id: "optimized-nad-plus-nmn-resveratrol-elite",
    name: "NMN Nicotinamide Mononucleotide with Resveratrol Elite",
    brand: "Life Extension",
    department: DEPARTMENT,
    category: "longevity",
    focus: "NMN · NAD+ support",
    image: "https://www.lifeextension.com/-/media/lifeextension/products/large/02559.png",
    url: "https://www.lifeextension.com/vitamins-supplements/item02559/optimized-nad-plus-nmn-nicotinamide-mononucleotide-resveratrol-elite-90",
  },
  {
    id: "vitamin-d3",
    name: "Vitamin D3",
    brand: "Life Extension",
    department: DEPARTMENT,
    category: "essential-vitamins",
    focus: "Vitamin D3",
    image: "https://www.lifeextension.com/-/media/lifeextension/products/large/01713.png",
    url: "https://www.lifeextension.com/vitamins-supplements/item01713/vitamin-d3",
  },
  {
    id: "low-dose-vitamin-k2",
    name: "Low Dose Vitamin K2",
    brand: "Life Extension",
    department: DEPARTMENT,
    category: "essential-vitamins",
    focus: "Vitamin K2",
    image: "https://www.lifeextension.com/-/media/lifeextension/products/large/01936.png",
    url: "https://www.lifeextension.com/vitamins-supplements/item01936/low-dose-vitamin-k2",
  },
  {
    id: "neuro-mag-magnesium-l-threonate",
    name: "Neuro-Mag Magnesium L-Threonate",
    brand: "Life Extension",
    department: DEPARTMENT,
    category: "cognitive",
    focus: "Magnesium L-threonate",
    image: "https://www.lifeextension.com/-/media/lifeextension/products/large/01603.png",
    url: "https://www.lifeextension.com/vitamins-supplements/item01603/neuro-mag-magnesium-l-threonate",
  },
];

/** Categories that currently have at least one product, in display order. */
export function activeCategories(products: Product[] = PRODUCTS) {
  return CATEGORIES.filter((category) => products.some((p) => p.category === category.id));
}

export function categoryLabel(id: ProductCategoryId) {
  return CATEGORIES.find((category) => category.id === id)?.label ?? id;
}
