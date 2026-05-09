import type { Metadata } from "next";
import { AboutPageClient } from "./AboutPageClient";

// ─── SEO ──────────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "About & Contact",
  description:
    "Learn about Voltex Electronics — our mission to bring premium technology to every home — and get in touch with our team.",
  openGraph: {
    title: "About Voltex Electronics",
    description:
      "Our mission: premium technology, accessible to everyone. Meet the team behind Voltex.",
  },
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return <AboutPageClient />;
}
