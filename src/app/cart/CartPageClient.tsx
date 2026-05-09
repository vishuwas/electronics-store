"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { CartItem } from "@/components/cart/CartItem";
import { Button } from "@/components/ui/Button";
import { formatCurrency } from "@/lib/utils";

// ─── Empty State ───────────────────────────────────────────────────────────────

function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center py-28 text-center">
      {/* Icon */}
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-2xl border border-white/[0.07] bg-[#111114]">
        <svg
          className="h-12 w-12 text-[#8b8b9a]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.25}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
          />
        </svg>
      </div>

      <h2 className="mb-2 font-display text-2xl font-bold text-[#e8e8ed]">
        Your cart is empty
      </h2>
      <p className="mb-8 max-w-xs text-[#8b8b9a]">
        Looks like you haven&apos;t added anything yet. Explore our store and
        find something you&apos;ll love.
      </p>

      <Link href="/products">
        <Button variant="primary" size="lg">
          Browse Products
        </Button>
      </Link>
    </div>
  );
}

// ─── Order Summary ─────────────────────────────────────────────────────────────

interface OrderSummaryProps {
  subtotal: number;
  totalItems: number;
  isAuthenticated: boolean;
}

function OrderSummary({ subtotal, totalItems, isAuthenticated }: OrderSummaryProps) {
  const shipping = subtotal >= 500 ? 0 : 9.99;
  const tax = +(subtotal * 0.08).toFixed(2);
  const total = subtotal + shipping + tax;

  return (
    <aside
      className="h-fit rounded-2xl border border-white/[0.07] bg-[#111114] p-6 lg:sticky lg:top-24"
      aria-label="Order summary"
    >
      <h2 className="mb-5 font-display text-lg font-bold text-[#e8e8ed]">
        Order Summary
      </h2>

      <dl className="space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-[#8b8b9a]">
            Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"})
          </dt>
          <dd className="text-[#e8e8ed]">{formatCurrency(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#8b8b9a]">Shipping</dt>
          <dd className={shipping === 0 ? "text-emerald-400" : "text-[#e8e8ed]"}>
            {shipping === 0 ? "Free" : formatCurrency(shipping)}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#8b8b9a]">Estimated Tax (8%)</dt>
          <dd className="text-[#e8e8ed]">{formatCurrency(tax)}</dd>
        </div>

        {shipping > 0 && (
          <p className="rounded-lg bg-[#1a1a1f] px-3 py-2 text-xs text-[#f59e0b]">
            Add {formatCurrency(500 - subtotal)} more for free shipping
          </p>
        )}

        <div className="my-1 border-t border-white/[0.07]" />

        <div className="flex items-center justify-between text-base font-semibold">
          <dt className="text-[#e8e8ed]">Total</dt>
          <dd className="font-display text-lg text-[#f59e0b]">
            {formatCurrency(total)}
          </dd>
        </div>
      </dl>

      <div className="mt-6 space-y-3">
        {isAuthenticated ? (
          <Button variant="primary" size="lg" fullWidth>
            Proceed to Checkout
          </Button>
        ) : (
          <>
            <Link href="/auth">
              <Button variant="primary" size="lg" fullWidth>
                Sign In to Checkout
              </Button>
            </Link>
            <Button variant="ghost" size="lg" fullWidth>
              Continue as Guest
            </Button>
            <p className="text-center text-xs text-[#8b8b9a]">
              Guest orders are not saved to your account
            </p>
          </>
        )}
      </div>

      {/* Trust badges */}
      <ul className="mt-6 space-y-2 border-t border-white/[0.07] pt-5">
        {[
          { icon: "🔒", text: "Secure SSL checkout" },
          { icon: "↩️", text: "30-day hassle-free returns" },
          { icon: "🚚", text: "Free shipping over $500" },
        ].map(({ icon, text }) => (
          <li key={text} className="flex items-center gap-2 text-xs text-[#8b8b9a]">
            <span aria-hidden="true">{icon}</span>
            {text}
          </li>
        ))}
      </ul>
    </aside>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────

export function CartPageClient() {
  const { items, totalItems, totalPrice, clearCart } = useCart();
  const { isAuthenticated, user } = useAuth();

  const isEmpty = items.length === 0;

  return (
    <section className="min-h-screen bg-[#0a0a0b] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Page header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-[#e8e8ed] sm:text-4xl">
              Shopping Cart
            </h1>
            {!isEmpty && (
              <p className="mt-1 text-sm text-[#8b8b9a]">
                {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
              </p>
            )}
          </div>

          {/* Auth status pill */}
          <div className="hidden items-center gap-2 sm:flex">
            <span
              className={`h-2 w-2 rounded-full ${
                isAuthenticated ? "bg-emerald-400" : "bg-[#8b8b9a]"
              }`}
              aria-hidden="true"
            />
            <span className="text-sm text-[#8b8b9a]">
              {isAuthenticated ? `Signed in as ${user?.name}` : "Guest session"}
            </span>
          </div>
        </div>

        {isEmpty ? (
          <EmptyCart />
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            {/* Items column */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <Link
                  href="/products"
                  className="flex items-center gap-1.5 text-sm text-[#8b8b9a] transition-colors hover:text-[#f59e0b]"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Continue Shopping
                </Link>

                <button
                  onClick={clearCart}
                  className="text-sm text-[#8b8b9a] transition-colors hover:text-red-400"
                  aria-label="Clear all items from cart"
                >
                  Clear cart
                </button>
              </div>

              {/* Cart items */}
              <ul className="space-y-3" aria-label="Cart items">
                {items.map((item) => (
                  <li key={item.product.id}>
                    <CartItem item={item} />
                  </li>
                ))}
              </ul>
            </div>

            {/* Summary column */}
            <OrderSummary
              subtotal={totalPrice}
              totalItems={totalItems}
              isAuthenticated={isAuthenticated}
            />
          </div>
        )}
      </div>
    </section>
  );
}
