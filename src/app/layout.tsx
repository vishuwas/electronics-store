import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://voltex-store.vercel.app"),
  title: {
    default: "Voltex — Premium Electronics Store",
    template: "%s | Voltex Electronics",
  },
  description:
    "Shop the latest laptops, smartphones, audio gear, cameras, and accessories at Voltex — your destination for premium consumer electronics.",
  keywords: [
    "electronics store",
    "laptops",
    "smartphones",
    "headphones",
    "cameras",
    "tech accessories",
  ],
  authors: [{ name: "Voltex Team" }],
  creator: "Voltex Electronics",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://voltex-store.vercel.app",
    siteName: "Voltex Electronics",
    title: "Voltex — Premium Electronics Store",
    description:
      "Shop the latest laptops, smartphones, audio gear, cameras, and accessories at Voltex.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Voltex Electronics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Voltex — Premium Electronics Store",
    description:
      "Shop the latest laptops, smartphones, audio gear, cameras, and accessories at Voltex.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1,
};

// ─── Layout ───────────────────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <AuthProvider>
          <CartProvider>
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
