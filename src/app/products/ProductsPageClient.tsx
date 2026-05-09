"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ProductCard } from "@/components/ui/ProductCard";
import { Button } from "@/components/ui/Button";
import {
  filterAndSortProducts,
  ALL_CATEGORIES,
  CATEGORY_LABELS,
} from "@/lib/utils";
import productsData from "@/data/products.json";
import type { Product, ProductFilters, ProductCategory } from "@/types";

const products = productsData as Product[];

const DEFAULT_FILTERS: ProductFilters = {
  category: "all",
  minPrice: 0,
  maxPrice: 3000,
  inStock: false,
  sortBy: "newest",
};

type LayoutMode = "grid" | "list";

export default function ProductsPageClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [search, setSearch] = useState(searchParams.get("q") ?? "");
  const [filters, setFilters] = useState<ProductFilters>({
    ...DEFAULT_FILTERS,
    category: (searchParams.get("category") as ProductCategory | "all") ?? "all",
  });
  const [layout, setLayout] = useState<LayoutMode>("grid");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Sync URL → state
  useEffect(() => {
    const cat = searchParams.get("category") as ProductCategory | "all" | null;
    const q = searchParams.get("q") ?? "";
    setSearch(q);
    if (cat) setFilters((f) => ({ ...f, category: cat }));
  }, [searchParams]);

  const filteredProducts = useMemo(
    () => filterAndSortProducts(products, filters, search),
    [filters, search]
  );

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    setSearch(e.target.value);
  }

  function handleCategoryChange(cat: ProductCategory | "all") {
    setFilters((f) => ({ ...f, category: cat }));
    const params = new URLSearchParams(searchParams);
    if (cat === "all") params.delete("category");
    else params.set("category", cat);
    router.replace(`/products?${params.toString()}`, { scroll: false });
  }

  function handleSortChange(e: React.ChangeEvent<HTMLSelectElement>) {
    setFilters((f) => ({ ...f, sortBy: e.target.value as ProductFilters["sortBy"] }));
  }

  function resetFilters() {
    setFilters(DEFAULT_FILTERS);
    setSearch("");
    router.replace("/products", { scroll: false });
  }

  const hasActiveFilters =
    filters.category !== "all" ||
    filters.inStock ||
    filters.minPrice > 0 ||
    filters.maxPrice < 3000 ||
    search.trim() !== "";

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      {/* Page header */}
      <div className="mb-8">
        <p className="text-xs font-mono text-amber-400 uppercase tracking-widest mb-2">
          Catalog
        </p>
        <h1 className="font-display font-bold text-3xl md:text-4xl text-white">
          All Products
        </h1>
        <p className="text-muted mt-2">
          {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""}
          {filters.category !== "all"
            ? ` in ${CATEGORY_LABELS[filters.category]}`
            : ""}
        </p>
      </div>

      {/* Search + controls bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        {/* Search input */}
        <div className="relative flex-1">
          <label htmlFor="product-search" className="sr-only">
            Search products
          </label>
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" aria-hidden="true">
            <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </span>
          <input
            id="product-search"
            type="search"
            value={search}
            onChange={handleSearchChange}
            placeholder="Search products, brands…"
            className="input-base w-full pl-9 pr-4 py-2.5 rounded-xl text-sm"
            autoComplete="off"
          />
        </div>

        {/* Sort */}
        <div>
          <label htmlFor="sort-select" className="sr-only">Sort by</label>
          <select
            id="sort-select"
            value={filters.sortBy}
            onChange={handleSortChange}
            className="input-base px-4 py-2.5 rounded-xl text-sm cursor-pointer appearance-none min-w-[160px]"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="rating">Top Rated</option>
            <option value="name">Name A–Z</option>
          </select>
        </div>

        {/* Layout toggle */}
        <div className="flex items-center gap-1 surface card-border rounded-xl p-1" role="group" aria-label="Layout view">
          <button
            onClick={() => setLayout("grid")}
            className={`p-2 rounded-lg transition-colors cursor-pointer ${layout === "grid" ? "bg-amber-400 text-obsidian-900" : "text-muted hover:text-white"}`}
            aria-label="Grid view"
            aria-pressed={layout === "grid"}
          >
            <GridIcon />
          </button>
          <button
            onClick={() => setLayout("list")}
            className={`p-2 rounded-lg transition-colors cursor-pointer ${layout === "list" ? "bg-amber-400 text-obsidian-900" : "text-muted hover:text-white"}`}
            aria-label="List view"
            aria-pressed={layout === "list"}
          >
            <ListIcon />
          </button>
        </div>

        {/* Mobile filter toggle */}
        <button
          onClick={() => setSidebarOpen((v) => !v)}
          className="sm:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl surface card-border text-sm font-display font-medium text-white cursor-pointer"
          aria-expanded={sidebarOpen}
          aria-controls="filter-panel"
        >
          <FilterIcon />
          Filters
          {hasActiveFilters && (
            <span className="w-2 h-2 rounded-full bg-amber-400" aria-label="Active filters" />
          )}
        </button>
      </div>

      <div className="flex gap-6">
        {/* Sidebar filters */}
        <aside
          id="filter-panel"
          className={`${sidebarOpen ? "block" : "hidden"} sm:block w-full sm:w-56 lg:w-60 flex-shrink-0`}
          aria-label="Product filters"
        >
          <div className="surface card-border rounded-2xl p-5 space-y-6 sticky top-20">
            {/* Category */}
            <fieldset>
              <legend className="font-display font-semibold text-sm text-white mb-3">
                Category
              </legend>
              <ul className="space-y-1" role="list">
                {ALL_CATEGORIES.map((cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => handleCategoryChange(cat)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                        filters.category === cat
                          ? "bg-amber-400/15 text-amber-400 font-semibold"
                          : "text-muted hover:text-white hover:bg-white/5"
                      }`}
                      aria-pressed={filters.category === cat}
                    >
                      {CATEGORY_LABELS[cat]}
                    </button>
                  </li>
                ))}
              </ul>
            </fieldset>

            {/* Price range */}
            <fieldset>
              <legend className="font-display font-semibold text-sm text-white mb-3">
                Max Price
              </legend>
              <input
                type="range"
                min={0}
                max={3000}
                step={50}
                value={filters.maxPrice}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, maxPrice: Number(e.target.value) }))
                }
                className="w-full accent-amber-400 cursor-pointer"
                aria-label={`Maximum price: $${filters.maxPrice}`}
              />
              <div className="flex justify-between text-xs font-mono text-muted mt-1.5">
                <span>$0</span>
                <span className="text-amber-400">${filters.maxPrice.toLocaleString()}</span>
                <span>$3,000</span>
              </div>
            </fieldset>

            {/* In stock */}
            <fieldset>
              <legend className="font-display font-semibold text-sm text-white mb-3">
                Availability
              </legend>
              <label className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.inStock}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, inStock: e.target.checked }))
                  }
                  className="w-4 h-4 rounded accent-amber-400 cursor-pointer"
                />
                <span className="text-sm text-muted group-hover:text-white transition-colors">
                  In stock only
                </span>
              </label>
            </fieldset>

            {/* Reset */}
            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                fullWidth
                onClick={resetFilters}
                className="text-rose-400 hover:bg-rose-400/10 hover:text-rose-300"
              >
                Reset filters
              </Button>
            )}
          </div>
        </aside>

        {/* Products */}
        <div className="flex-1 min-w-0">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 surface card-border rounded-2xl">
              <p className="text-4xl mb-4" aria-hidden="true">🔍</p>
              <h2 className="font-display font-semibold text-lg text-white mb-2">
                No products found
              </h2>
              <p className="text-muted text-sm mb-6">
                Try adjusting your search or filters.
              </p>
              <Button variant="secondary" onClick={resetFilters}>
                Clear filters
              </Button>
            </div>
          ) : layout === "grid" ? (
            <ul
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              aria-label={`${filteredProducts.length} products`}
              role="list"
            >
              {filteredProducts.map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} layout="grid" />
                </li>
              ))}
            </ul>
          ) : (
            <ul className="flex flex-col gap-4" aria-label={`${filteredProducts.length} products`} role="list">
              {filteredProducts.map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} layout="list" />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function GridIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
  );
}
function ListIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
    </svg>
  );
}
function FilterIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" />
    </svg>
  );
}
