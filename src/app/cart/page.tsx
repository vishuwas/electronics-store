import type { Metadata } from "next";
import { CartPageClient } from "./CartPageClient";

// ─── SEO ──────────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Shopping Cart",
  description:
    "Review your selected items, update quantities, and proceed to checkout at Voltex Electronics.",
  robots: { index: false, follow: false },
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CartPage() {
  return <CartPageClient />;
}
