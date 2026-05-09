import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import productsData from "@/data/products.json";
import type { Product } from "@/types";

export const metadata: Metadata = {
  title: "Voltex — Premium Electronics Store",
  description:
    "Discover the latest laptops, smartphones, audio gear, cameras, and accessories at Voltex. Shop top brands with free 2-day shipping.",
  openGraph: {
    title: "Voltex — Premium Electronics Store",
    description:
      "Discover the latest laptops, smartphones, audio gear, cameras, and accessories at Voltex.",
  },
};

export default function HomePage() {
  const products = productsData as Product[];

  return (
    <>
      <Hero />
      <FeaturedProducts products={products} />
    </>
  );
}
