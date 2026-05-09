// ─── Product ──────────────────────────────────────────────────────────────────

export type ProductCategory =
  | "laptops"
  | "phones"
  | "audio"
  | "cameras"
  | "accessories"
  | "displays";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  images: string[];
  description: string;
  shortDescription: string;
  specs: ProductSpec[];
  badge?: "new" | "sale" | "popular" | "limited";
  inStock: boolean;
  featured: boolean;
}

// ─── Cart ─────────────────────────────────────────────────────────────────────

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
}

// ─── Auth / User ──────────────────────────────────────────────────────────────

export type UserRole = "guest" | "user" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// ─── Filters ──────────────────────────────────────────────────────────────────

export interface ProductFilters {
  category: ProductCategory | "all";
  minPrice: number;
  maxPrice: number;
  inStock: boolean;
  sortBy: "price-asc" | "price-desc" | "rating" | "name" | "newest";
}

// ─── Contact Form ─────────────────────────────────────────────────────────────

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// ─── UI ───────────────────────────────────────────────────────────────────────

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";
