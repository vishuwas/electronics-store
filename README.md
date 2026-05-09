# ⚡ Voltex Electronics — Next.js Product Showcase

A production-grade, mini electronics store built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**. Features a polished dark-luxury aesthetic with complete e-commerce flows: browsing, searching, filtering, product detail, cart management, and authentication.

---

## 🚀 Setup & Run

### Prerequisites

- Node.js ≥ 18.x
- npm ≥ 9.x (or pnpm / yarn)

### Installation

```bash
# Clone the repository
git clone https://github.com/vishuwas/electronics-store.git
cd electronics-store

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command              | Description                    |
| -------------------- | ------------------------------ |
| `npm run dev`        | Start development server (HMR) |
| `npm run build`      | Production build               |
| `npm run start`      | Run production build locally   |
| `npm run lint`       | ESLint check                   |
| `npm run type-check` | TypeScript strict check        |

### Demo Credentials (Mock Auth)

| Email           | Password  | Role  |
| --------------- | --------- | ----- |
| demo@voltex.io  | demo1234  | User  |
| admin@voltex.io | admin1234 | Admin |

Guest users can browse and add to cart without logging in.

---

## 🛠 Tech Stack

| Layer       | Technology                              |
| ----------- | --------------------------------------- |
| Framework   | Next.js 14 (App Router)                 |
| Language    | TypeScript 5                            |
| Styling     | Tailwind CSS 3 + CSS Custom Properties  |
| State       | React Context API + useReducer          |
| Data        | Static local JSON                       |
| Images      | next/image with Unsplash CDN            |
| Fonts       | Google Fonts — Syne (display) + DM Sans |
| Persistence | localStorage (cart + session)           |
| Deployment  | Vercel-ready (static + SSG)             |

---

## 📁 Folder Structure

```
electronics-store/
├── next.config.mjs               # Image domains, Next.js config
├── tailwind.config.ts            # Design tokens, custom colors, keyframes
├── tsconfig.json                 # TypeScript config with @/* alias
│
└── src/
    ├── app/                      # Next.js App Router pages
    │   ├── layout.tsx            # Root layout — providers, fonts, metadata
    │   ├── globals.css           # Tailwind directives + CSS variables + utilities
    │   ├── page.tsx              # Home: Hero + Featured Products
    │   │
    │   ├── products/
    │   │   ├── page.tsx          # Products listing (server component + metadata)
    │   │   ├── ProductsPageClient.tsx  # Client: search, filter, grid
    │   │   └── [id]/
    │   │       ├── page.tsx      # Product detail (SSG + dynamic metadata)
    │   │       └── AddToCartButton.tsx  # Isolated client component for cart action
    │   │
    │   ├── cart/
    │   │   ├── page.tsx          # Cart page (metadata)
    │   │   └── CartPageClient.tsx  # Cart items, order summary, checkout
    │   │
    │   ├── auth/
    │   │   ├── page.tsx          # Auth page (metadata)
    │   │   └── AuthPageClient.tsx  # Login / Register / Guest flow tabs
    │   │
    │   └── about/
    │       ├── page.tsx          # About page (metadata)
    │       └── AboutPageClient.tsx  # Company story, team, contact form
    │
    ├── components/               # Reusable UI components
    │   ├── layout/
    │   │   ├── Navbar.tsx        # Sticky nav, cart badge, auth state, mobile menu
    │   │   └── Footer.tsx        # Links, socials, copyright
    │   │
    │   ├── home/
    │   │   ├── Hero.tsx          # Hero section with CTA buttons
    │   │   └── FeaturedProducts.tsx  # Featured product grid
    │   │
    │   ├── ui/                   # Primitive UI components
    │   │   ├── Button.tsx        # Variants: primary, secondary, ghost, danger
    │   │   ├── Badge.tsx         # Product badges: new, sale, popular, limited
    │   │   ├── ProductCard.tsx   # Card with image, rating, price, add-to-cart
    │   │   └── StarRating.tsx    # Accessible star rating display
    │   │
    │   └── cart/
    │       └── CartItem.tsx      # Cart row: image, name, qty stepper, remove
    │
    ├── context/                  # Global React state
    │   ├── CartContext.tsx        # Cart reducer, localStorage persistence, hooks
    │   └── AuthContext.tsx        # Mock auth, session hydration, login/logout
    │
    ├── data/
    │   └── products.json         # 10 sample products across 6 categories
    │
    ├── types/
    │   └── index.ts              # Product, CartItem, User, AuthState, Filters
    │
    └── lib/
        └── utils.ts              # formatPrice, formatCurrency, filterAndSortProducts,
                                  # getRelatedProducts, getRatingStars, cn()
```

---

## 📄 Pages Overview

### 1. Home (`/`)

- **Hero** — headline, sub-copy, dual CTA buttons, ambient glow background
- **Featured Products** — filtered `featured: true` products from JSON

### 2. Products (`/products`)

- Real-time **search** filtering on name/brand/description
- **Category filter** tabs (All, Laptops, Phones, Audio, Cameras, Accessories, Displays)
- **Price range** slider + **In Stock** toggle + **Sort** dropdown
- Responsive grid with `ProductCard` components
- Filter/search state managed in client component with `useMemo`

### 3. Product Detail (`/products/[slug]`)

- **SSG** — pre-built at build time via `generateStaticParams`
- **Dynamic SEO metadata** per product (name, brand, price, rating in meta description)
- Image gallery with thumbnail strip
- Specs table, related products, trust badges
- `AddToCartButton` isolated as a client component

### 4. Cart (`/cart`)

- Full cart item list with `CartItem` components
- Quantity increment/decrement and remove
- Order summary: subtotal, shipping (free over $500), estimated tax, total
- **Guest vs authenticated** checkout split: guests see "Sign In to Checkout" + "Continue as Guest"

### 5. Auth (`/auth`)

- Tab-based login/register UI
- **Mock login** with validation and simulated 800ms network delay
- Register flow with success state (demo only)
- **Guest banner** with direct "continue browsing" path
- Auto-redirect if already authenticated

### 6. About (`/about`)

- Company stats, mission, values grid, team cards
- Full **contact form** with field validation and success confirmation

---

## 🔍 SEO Implementation

### Per-page Metadata (`generateMetadata`)

Every page exports a `metadata` object or `generateMetadata` function:

```tsx
// Static page
export const metadata: Metadata = {
  title: "Products — Browse All Electronics",
  description: "...",
  openGraph: { title: "...", description: "..." },
};

// Dynamic SSG page (product detail)
export async function generateMetadata({ params }): Promise<Metadata> {
  const product = products.find((p) => p.slug === params.slug);
  return {
    title: `${product.name} — ${product.brand}`,
    description: `${product.shortDescription}. Now ${formatPrice(product.price)}.`,
    openGraph: { images: [{ url: product.image }] },
  };
}
```

### Root Layout Metadata

Defined in `layout.tsx`:

- `metadataBase` for resolving relative URLs
- Template string `%s | Voltex Electronics` for child page titles
- OpenGraph + Twitter card defaults
- robots configuration

### Semantic HTML

- `<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`, `<aside>`, `<address>` used correctly
- Single `<h1>` per page; proper `h2`/`h3` hierarchy
- `aria-label`, `aria-current`, `aria-live`, `role="list"`, `aria-invalid` throughout
- `<dl>` for spec tables, `<ul>` for product grids with `role="list"`

### Additional SEO Wins

- `generateStaticParams` generates all product slugs at build time (SSG = no JS needed to index)
- `next/image` adds `width`, `height`, `srcset`, and lazy loading automatically
- Canonical URLs resolved via `metadataBase`
- Auth and cart pages set `robots: { index: false }` to prevent indexing private pages

---

## ⚡ Performance Considerations

| Concern            | Approach                                                                                              |
| ------------------ | ----------------------------------------------------------------------------------------------------- |
| Image optimization | `next/image` with `sizes` prop, `priority` on above-fold images                                       |
| Bundle splitting   | Client components isolated (e.g. `AddToCartButton`, `CartPageClient`) so server pages ship minimal JS |
| SSG                | All product pages pre-rendered at build time; no server runtime needed                                |
| Font loading       | Google Fonts loaded with `preconnect` + `display=swap` in `<head>`                                    |
| Filter performance | `useMemo` on product filtering to prevent redundant re-computations                                   |
| localStorage       | Cart and session hydrated once on mount; writes debounced by React effect batching                    |
| CSS                | Tailwind purges unused classes; custom utilities in globals.css avoid runtime CSS-in-JS overhead      |
| First Load JS      | All pages under 115 kB first load JS (Next.js build output confirms)                                  |

---

## 🤖 AI Usage During Development

This project was built with Claude (Anthropic) as a senior frontend engineering pair. Here's an honest breakdown of how AI was used at each stage:

### Architecture Planning

- AI proposed the folder structure (server/client component split, context placement, types separation)
- AI recommended keeping `AddToCartButton` as a separate client leaf to minimise SSG page JS payload

### Code Generation

- All TypeScript types (`types/index.ts`) generated and reviewed for completeness
- CartContext and AuthContext fully authored with `useReducer` patterns and localStorage hydration
- All component code generated with accessibility attributes included from the start

### Design Decisions

- AI selected the "dark luxury electronics" aesthetic (Syne + DM Sans fonts, amber accent on obsidian background)
- CSS custom property system proposed and authored by AI for consistent theming
- Tailwind `theme.extend` configuration structured for the design token system

### Validation & Refinement

- TypeScript errors caught by `tsc --noEmit` after generation; AI fixed the missing `formatCurrency` export and the `AddToCartButton` import
- Build errors (next.config.ts → .mjs) diagnosed and resolved
- SEO metadata reviewed for uniqueness, completeness, and semantic correctness

### What Was Written Manually

- Product JSON data was human-reviewed for realistic values, pricing, and spec accuracy
- Final README editorial voice written to be direct and specific, not AI-padded

### AI Usage Quality Assessment

The AI was most effective as an **accelerant** for boilerplate-heavy, architecture-consistent code (contexts, types, page scaffolding) and least needed for creative/judgment decisions (which products to include, whether the UI "felt right"). The human engineer's role was directing aesthetic choices, reviewing accessibility correctness, and validating that the generated architecture matches real-world Next.js best practices.

---

## 🗂 Sample Product Data

The store includes 10 products across 6 categories defined in `src/data/products.json`:

| Category    | Products                                    |
| ----------- | ------------------------------------------- |
| Laptops     | Apex Pro 16", PixelBook Air 14"             |
| Phones      | Nova X15, Orion 12 Pro                      |
| Audio       | SoundArc Pro Headphones, TrueAir X3 Earbuds |
| Cameras     | VisionMark X70, DronEye 4K Pro              |
| Displays    | Aura 4K Monitor 27"                         |
| Accessories | NovaPower 65W Charger, MagGrip Stand        |

Each product includes: `id`, `slug`, `name`, `brand`, `category`, `price`, `originalPrice?`, `rating`, `reviewCount`, `image`, `images[]`, `description`, `shortDescription`, `specs[]`, `badge?`, `inStock`, `featured`.

---
