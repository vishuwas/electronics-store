"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import type { CartItem as CartItemType } from "@/types";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart();
  const { product, quantity } = item;
  const lineTotal = product.price * quantity;

  return (
    <article className="flex gap-4 p-5 surface card-border rounded-2xl">
      {/* Thumbnail */}
      <Link
        href={`/products/${product.slug}`}
        className="relative w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden bg-obsidian-700 flex-shrink-0"
        aria-label={`View ${product.name}`}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="96px"
          className="object-cover"
        />
      </Link>

      {/* Details */}
      <div className="flex flex-1 flex-col gap-2 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-mono text-amber-400/70 uppercase tracking-widest">
              {product.brand}
            </p>
            <h3 className="font-display font-semibold text-sm text-white leading-snug mt-0.5">
              <Link
                href={`/products/${product.slug}`}
                className="hover:text-amber-400 transition-colors"
              >
                {product.name}
              </Link>
            </h3>
            <p className="text-[11px] text-muted mt-0.5 font-mono capitalize">
              {product.category}
            </p>
          </div>

          {/* Remove */}
          <button
            onClick={() => removeItem(product.id)}
            className="p-1.5 rounded-lg text-muted hover:text-rose-400 hover:bg-rose-400/10 transition-colors flex-shrink-0 cursor-pointer"
            aria-label={`Remove ${product.name} from cart`}
          >
            <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>

        {/* Quantity + price row */}
        <div className="flex items-center justify-between mt-auto">
          {/* Quantity stepper */}
          <div
            className="flex items-center gap-0 rounded-lg overflow-hidden border border-white/[0.08] bg-obsidian-700"
            role="group"
            aria-label={`Quantity for ${product.name}`}
          >
            <button
              onClick={() => updateQuantity(product.id, quantity - 1)}
              className="w-8 h-8 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              aria-label="Decrease quantity"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </button>
            <span
              className="w-9 text-center text-sm font-mono font-medium text-white select-none"
              aria-live="polite"
              aria-label={`${quantity} items`}
            >
              {quantity}
            </span>
            <button
              onClick={() => updateQuantity(product.id, quantity + 1)}
              className="w-8 h-8 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              aria-label="Increase quantity"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>

          {/* Line total */}
          <div className="text-right">
            <span className="font-display font-bold text-base text-white">
              {formatPrice(lineTotal)}
            </span>
            {quantity > 1 && (
              <p className="text-[11px] text-muted font-mono">
                {formatPrice(product.price)} each
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
