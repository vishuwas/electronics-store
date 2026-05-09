import type { Metadata } from "next";
import { Suspense } from "react";
import ProductsPageClient from "./ProductsPageClient";

export const metadata: Metadata = {
  title: "All Products — Electronics Shop",
  description:
    "Browse our full catalog of laptops, smartphones, headphones, cameras, displays, and accessories. Filter by category, price, and availability.",
  openGraph: {
    title: "All Products | Voltex Electronics",
    description:
      "Browse laptops, phones, audio, cameras, and accessories at Voltex.",
  },
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-14">
          <div className="animate-pulse space-y-4">
            <div className="h-8 w-40 bg-obsidian-600 rounded-lg" />
            <div className="grid grid-cols-3 gap-5 mt-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-72 bg-obsidian-700 rounded-2xl" />
              ))}
            </div>
          </div>
        </div>
      }
    >
      <ProductsPageClient />
    </Suspense>
  );
}
