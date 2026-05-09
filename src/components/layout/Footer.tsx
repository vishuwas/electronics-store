import React from "react";
import Link from "next/link";

const FOOTER_LINKS = {
  Shop: [
    { href: "/products", label: "All Products" },
    { href: "/products?category=laptops", label: "Laptops" },
    { href: "/products?category=phones", label: "Phones" },
    { href: "/products?category=audio", label: "Audio" },
    { href: "/products?category=cameras", label: "Cameras" },
  ],
  Company: [
    { href: "/about", label: "About Us" },
    { href: "/about#contact", label: "Contact" },
    { href: "#", label: "Careers" },
    { href: "#", label: "Press" },
  ],
  Support: [
    { href: "#", label: "FAQ" },
    { href: "#", label: "Shipping & Returns" },
    { href: "#", label: "Warranty" },
    { href: "#", label: "Track Order" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] mt-20" aria-label="Site footer">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4 group" aria-label="Voltex Electronics">
              <span className="w-7 h-7 rounded-lg bg-amber-400 flex items-center justify-center shadow-amber">
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="#0a0a0b" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="font-display font-bold text-lg text-white">
                Volt<span className="text-amber-400">ex</span>
              </span>
            </Link>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              Premium electronics for people who demand more from their technology.
            </p>
            <div className="flex gap-3 mt-5">
              {["Twitter", "Instagram", "YouTube"].map((social) => (
                <a
                  key={social}
                  href="#"
                  aria-label={`Voltex on ${social}`}
                  className="w-8 h-8 rounded-lg bg-obsidian-600 border border-white/10 flex items-center justify-center text-muted hover:text-amber-400 hover:border-amber-400/30 transition-colors text-xs font-mono"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h3 className="font-display font-semibold text-sm text-white mb-4 tracking-wide">
                {section}
              </h3>
              <ul className="space-y-2.5" role="list">
                {links.map(({ href, label }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-muted hover:text-white transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted font-mono">
            © {new Date().getFullYear()} Voltex Electronics, Inc. All rights reserved.
          </p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service", "Cookie Settings"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs text-muted hover:text-white/70 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
