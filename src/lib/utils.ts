import type { Product, ProductFilters, ProductCategory } from "@/types";

// ─── Formatting ───────────────────────────────────────────────────────────────

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatDiscount(
  originalPrice: number,
  currentPrice: number
): number {
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

// ─── Product Filtering & Sorting ──────────────────────────────────────────────

export function filterAndSortProducts(
  products: Product[],
  filters: ProductFilters,
  searchQuery: string
): Product[] {
  let result = [...products];

  // Search
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    );
  }

  // Category filter
  if (filters.category !== "all") {
    result = result.filter((p) => p.category === filters.category);
  }

  // Price filter
  result = result.filter(
    (p) => p.price >= filters.minPrice && p.price <= filters.maxPrice
  );

  // Stock filter
  if (filters.inStock) {
    result = result.filter((p) => p.inStock);
  }

  // Sort
  switch (filters.sortBy) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      result.sort((a, b) => b.rating - a.rating);
      break;
    case "name":
      result.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "newest":
    default:
      // Data order is assumed newest first
      break;
  }

  return result;
}

// ─── Product Lookups ──────────────────────────────────────────────────────────

export function getProductById(
  products: Product[],
  id: string
): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductBySlug(
  products: Product[],
  slug: string
): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(products: Product[]): Product[] {
  return products.filter((p) => p.featured);
}

export function getRelatedProducts(
  products: Product[],
  current: Product,
  limit = 4
): Product[] {
  return products
    .filter((p) => p.category === current.category && p.id !== current.id)
    .slice(0, limit);
}

// ─── Category Helpers ─────────────────────────────────────────────────────────

export const CATEGORY_LABELS: Record<ProductCategory | "all", string> = {
  all: "All Products",
  laptops: "Laptops",
  phones: "Phones",
  audio: "Audio",
  cameras: "Cameras",
  accessories: "Accessories",
  displays: "Displays",
};

export const ALL_CATEGORIES: (ProductCategory | "all")[] = [
  "all",
  "laptops",
  "phones",
  "audio",
  "cameras",
  "accessories",
  "displays",
];

// ─── Badge Helpers ────────────────────────────────────────────────────────────

export const BADGE_STYLES: Record<
  NonNullable<Product["badge"]>,
  { label: string; classes: string }
> = {
  new: { label: "New", classes: "bg-emerald-500 text-white" },
  sale: { label: "Sale", classes: "bg-amber-500 text-obsidian-900" },
  popular: { label: "Popular", classes: "bg-blue-500 text-white" },
  limited: { label: "Limited", classes: "bg-rose-500 text-white" },
};

// ─── Star Rating ──────────────────────────────────────────────────────────────

export function getRatingStars(rating: number): {
  full: number;
  half: boolean;
  empty: number;
} {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return { full, half, empty };
}

// ─── Currency (alias for formatPrice that supports decimals) ──────────────────

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

// ─── Class Merging (lightweight) ──────────────────────────────────────────────

export function cn(...classes: (string | undefined | null | boolean)[]): string {
  return classes.filter(Boolean).join(" ");
}
