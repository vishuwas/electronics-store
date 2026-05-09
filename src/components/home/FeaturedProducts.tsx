import React from "react";
import Link from "next/link";
import { ProductCard } from "@/components/ui/ProductCard";
import { getFeaturedProducts } from "@/lib/utils";
import type { Product } from "@/types";

interface FeaturedProductsProps {
  products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  const featured = getFeaturedProducts(products);

  return (
    <section
      className="py-20 md:py-28"
      aria-labelledby="featured-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-mono text-amber-400 uppercase tracking-widest mb-3">
              Handpicked for you
            </p>
            <h2
              id="featured-heading"
              className="font-display font-bold text-3xl md:text-4xl text-white"
            >
              Featured Products
            </h2>
            <p className="text-muted mt-2 max-w-lg">
              The best in performance, design, and value — curated by our team.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-display font-semibold text-amber-400 hover:text-amber-300 transition-colors group whitespace-nowrap"
          >
            View all products
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        </div>

        {/* Products grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          role="list"
          aria-label="Featured products"
        >
          {featured.map((product) => (
            <div key={product.id} role="listitem">
              <ProductCard product={product} layout="grid" />
            </div>
          ))}
        </div>

        {/* Category quick links */}
        <div className="mt-16 pt-12 border-t border-white/[0.06]">
          <p className="text-xs font-mono text-muted uppercase tracking-widest text-center mb-8">
            Browse by category
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: "Laptops", icon: "💻", slug: "laptops" },
              { label: "Phones", icon: "📱", slug: "phones" },
              { label: "Audio", icon: "🎧", slug: "audio" },
              { label: "Cameras", icon: "📷", slug: "cameras" },
              { label: "Displays", icon: "🖥️", slug: "displays" },
              { label: "Accessories", icon: "⌨️", slug: "accessories" },
            ].map(({ label, icon, slug }) => (
              <Link
                key={slug}
                href={`/products?category=${slug}`}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-obsidian-700 border border-white/[0.07] hover:border-amber-400/30 hover:bg-obsidian-600 transition-all duration-150 text-sm font-display font-medium text-white/80 hover:text-white"
              >
                <span aria-hidden="true">{icon}</span>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
