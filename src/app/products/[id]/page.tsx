import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import productsData from "@/data/products.json";
import type { Product } from "@/types";
import { formatPrice, formatDiscount, getRelatedProducts } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { ProductCard } from "@/components/ui/ProductCard";
import { AddToCartButton } from "./AddToCartButton";

const products = productsData as Product[];

// ─── Static Params (SSG) ──────────────────────────────────────────────────────

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

// ─── Dynamic Metadata ─────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) return { title: "Product Not Found" };

  const discount = product.originalPrice
    ? formatDiscount(product.originalPrice, product.price)
    : null;

  const descriptionParts = [
    `${product.name} by ${product.brand}.`,
    product.shortDescription,
    discount ? `Save ${discount}% — now ${formatPrice(product.price)}.` : `${formatPrice(product.price)}.`,
    `Rated ${product.rating}/5 by ${product.reviewCount.toLocaleString()} customers.`,
  ];

  return {
    title: `${product.name} — ${product.brand}`,
    description: descriptionParts.join(" "),
    openGraph: {
      title: `${product.name} | Voltex Electronics`,
      description: descriptionParts.join(" "),
      images: [{ url: product.image, alt: product.name }],
    },
  };
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) notFound();

  const related = getRelatedProducts(products, product, 4);
  const discount = product.originalPrice
    ? formatDiscount(product.originalPrice, product.price)
    : null;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex items-center gap-2 text-xs font-mono text-muted" role="list">
          <li>
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/products" className="hover:text-white transition-colors">Products</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href={`/products?category=${product.category}`}
              className="hover:text-white transition-colors capitalize"
            >
              {product.category}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-white truncate max-w-[200px]" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      {/* Main section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Image panel */}
        <div className="space-y-3">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-obsidian-700 card-border">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {product.badge && (
              <span className="absolute top-4 left-4">
                <Badge badge={product.badge} />
              </span>
            )}
          </div>

          {/* Thumbnail strip */}
          {product.images.length > 1 && (
            <div className="flex gap-3" role="list" aria-label="Product images">
              {product.images.map((img, i) => (
                <div
                  key={i}
                  role="listitem"
                  className="relative w-20 h-20 rounded-xl overflow-hidden bg-obsidian-700 card-border flex-shrink-0"
                >
                  <Image
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info panel */}
        <div className="flex flex-col gap-6">
          {/* Brand + name */}
          <div>
            <p className="text-xs font-mono text-amber-400 uppercase tracking-widest mb-2">
              {product.brand}
            </p>
            <h1 className="font-display font-bold text-2xl md:text-3xl text-white leading-snug">
              {product.name}
            </h1>
            <p className="text-muted mt-2 text-sm leading-relaxed">
              {product.shortDescription}
            </p>
          </div>

          {/* Rating */}
          <StarRating
            rating={product.rating}
            reviewCount={product.reviewCount}
            size="md"
          />

          {/* Price */}
          <div className="flex items-end gap-4 py-4 border-y border-white/[0.06]">
            <span className="font-display font-extrabold text-3xl text-white">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-muted line-through font-mono">
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 text-sm font-mono font-semibold">
                  -{discount}%
                </span>
              </>
            )}
          </div>

          {/* Description */}
          <div>
            <h2 className="font-display font-semibold text-sm text-white mb-2">
              About this product
            </h2>
            <p className="text-muted text-sm leading-relaxed">{product.description}</p>
          </div>

          {/* Stock status */}
          <div className="flex items-center gap-2 text-sm">
            <span
              className={`w-2 h-2 rounded-full ${product.inStock ? "bg-emerald-400" : "bg-rose-500"}`}
              aria-hidden="true"
            />
            <span
              className={product.inStock ? "text-emerald-400 font-mono" : "text-rose-400 font-mono"}
            >
              {product.inStock ? "In Stock — Ships in 1–2 days" : "Out of Stock"}
            </span>
          </div>

          {/* Add to cart */}
          <AddToCartButton product={product} />

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            {[
              { icon: "🚚", label: "Free 2-Day Shipping" },
              { icon: "↩️", label: "30-Day Returns" },
              { icon: "🛡️", label: "2-Year Warranty" },
            ].map(({ icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-1.5 p-3 surface card-border rounded-xl text-center"
              >
                <span className="text-lg" aria-hidden="true">{icon}</span>
                <span className="text-[11px] text-muted font-mono leading-tight">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Specs table */}
      <section className="mt-14" aria-labelledby="specs-heading">
        <h2
          id="specs-heading"
          className="font-display font-bold text-xl text-white mb-6"
        >
          Technical Specifications
        </h2>
        <div className="surface card-border rounded-2xl overflow-hidden">
          <dl>
            {product.specs.map((spec, i) => (
              <div
                key={spec.label}
                className={`grid grid-cols-2 gap-4 px-5 py-3.5 ${i % 2 === 0 ? "bg-transparent" : "bg-obsidian-700/40"}`}
              >
                <dt className="text-sm font-display font-medium text-muted">
                  {spec.label}
                </dt>
                <dd className="text-sm text-white font-mono">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-16" aria-labelledby="related-heading">
          <h2
            id="related-heading"
            className="font-display font-bold text-xl text-white mb-6"
          >
            You Might Also Like
          </h2>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            role="list"
          >
            {related.map((p) => (
              <div key={p.id} role="listitem">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
