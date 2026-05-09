"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Badge } from "./Badge";
import { StarRating } from "./StarRating";
import { Button } from "./Button";
import { useCart } from "@/context/CartContext";
import { formatPrice, formatDiscount } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  layout?: "grid" | "list";
}

export function ProductCard({ product, layout = "grid" }: ProductCardProps) {
  const { addItem, isInCart, getItemQuantity } = useCart();
  const inCart = isInCart(product.id);
  const qty = getItemQuantity(product.id);

  const discount =
    product.originalPrice
      ? formatDiscount(product.originalPrice, product.price)
      : null;

  if (layout === "list") {
    return (
      <article className="card-hover card-border surface rounded-2xl overflow-hidden flex gap-0">
        <Link
          href={`/products/${product.slug}`}
          className="relative w-40 md:w-56 flex-shrink-0 bg-obsidian-700 block"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 160px, 224px"
            className="object-cover"
          />
          {product.badge && (
            <span className="absolute top-2 left-2 z-10">
              <Badge badge={product.badge} />
            </span>
          )}
        </Link>

        <div className="flex flex-col flex-1 p-5 gap-3">
          <div>
            <p className="text-xs font-mono text-amber-400 uppercase tracking-widest mb-1">
              {product.brand}
            </p>
            <h3 className="font-display font-semibold text-base text-white leading-snug">
              <Link
                href={`/products/${product.slug}`}
                className="hover:text-amber-400 transition-colors"
              >
                {product.name}
              </Link>
            </h3>
            <p className="text-xs text-muted mt-1 line-clamp-2">
              {product.shortDescription}
            </p>
          </div>

          <StarRating rating={product.rating} reviewCount={product.reviewCount} />

          <div className="flex items-center justify-between mt-auto pt-2">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-display font-bold text-white">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-sm text-muted line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="text-xs text-emerald-400 font-mono">
                    -{discount}%
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-2">
              {!product.inStock ? (
                <span className="text-xs text-rose-400 font-mono">Out of stock</span>
              ) : inCart ? (
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-amber-400 font-mono">In cart ({qty})</span>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => addItem(product)}
                    aria-label={`Add another ${product.name} to cart`}
                  >
                    +1
                  </Button>
                </div>
              ) : (
                <Button
                  size="sm"
                  onClick={() => addItem(product)}
                  aria-label={`Add ${product.name} to cart`}
                >
                  Add to Cart
                </Button>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  }

  // Grid layout (default)
  return (
    <article className="card-hover card-border surface rounded-2xl overflow-hidden flex flex-col group">
      {/* Image */}
      <Link
        href={`/products/${product.slug}`}
        className="relative h-52 bg-obsidian-700 block overflow-hidden flex-shrink-0"
        aria-label={`View ${product.name}`}
        tabIndex={-1}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && <Badge badge={product.badge} />}
          {!product.inStock && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold bg-obsidian-800/90 text-muted border border-white/10">
              Out of Stock
            </span>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <div>
          <p className="text-xs font-mono text-amber-400/80 uppercase tracking-widest mb-1">
            {product.brand}
          </p>
          <h3 className="font-display font-semibold text-sm text-white leading-snug">
            <Link
              href={`/products/${product.slug}`}
              className="hover:text-amber-400 transition-colors focus-visible:text-amber-400"
            >
              {product.name}
            </Link>
          </h3>
          <p className="text-xs text-muted mt-1.5 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <StarRating rating={product.rating} reviewCount={product.reviewCount} />

        {/* Price + CTA */}
        <div className="mt-auto pt-3 border-t border-white/5">
          <div className="flex items-end justify-between gap-2">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-base font-display font-bold text-white">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-muted line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
              {discount && (
                <span className="text-xs text-emerald-400 font-mono">
                  Save {discount}%
                </span>
              )}
            </div>

            {product.inStock ? (
              inCart ? (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => addItem(product)}
                  aria-label={`Add another ${product.name} to cart. Already have ${qty}.`}
                >
                  +1 ({qty})
                </Button>
              ) : (
                <Button
                  size="sm"
                  onClick={() => addItem(product)}
                  aria-label={`Add ${product.name} to cart`}
                >
                  Add
                </Button>
              )
            ) : (
              <span className="text-xs text-rose-400/80 font-mono">Sold out</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
