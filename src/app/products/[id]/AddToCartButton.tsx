"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import type { Product } from "@/types";

interface AddToCartButtonProps {
  product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem, isInCart, getItemQuantity } = useCart();
  const [added, setAdded] = useState(false);

  const inCart = isInCart(product.id);
  const qty = getItemQuantity(product.id);

  const handleAdd = () => {
    if (!product.inStock) return;
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-3">
        <Button
          variant="primary"
          size="lg"
          onClick={handleAdd}
          disabled={!product.inStock}
          aria-label={
            !product.inStock
              ? "Out of stock"
              : inCart
              ? `Add another ${product.name} to cart`
              : `Add ${product.name} to cart`
          }
          className="flex-1"
        >
          {added ? (
            <>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              Added!
            </>
          ) : !product.inStock ? (
            "Out of Stock"
          ) : (
            <>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Add to Cart
            </>
          )}
        </Button>

        {inCart && (
          <Link href="/cart">
            <Button variant="secondary" size="lg" aria-label="View cart">
              View Cart
              {qty > 0 && (
                <span className="ml-1 h-5 w-5 rounded-full bg-amber-400/20 text-amber-400 text-xs font-mono font-bold flex items-center justify-center">
                  {qty}
                </span>
              )}
            </Button>
          </Link>
        )}
      </div>

      {inCart && (
        <p className="text-xs text-emerald-400 font-mono flex items-center gap-1.5">
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
          {qty} {qty === 1 ? "unit" : "units"} in your cart
        </p>
      )}
    </div>
  );
}
