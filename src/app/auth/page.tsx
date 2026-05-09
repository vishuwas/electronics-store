import type { Metadata } from "next";
import { AuthPageClient } from "./AuthPageClient";

// ─── SEO ──────────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Sign In — Your Account",
  description:
    "Sign in to your Voltex account to track orders, save wishlists, and enjoy a personalised shopping experience.",
  robots: { index: false, follow: false },
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AuthPage() {
  return <AuthPageClient />;
}
