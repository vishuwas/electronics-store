import React from "react";
import Link from "next/link";

export function Hero() {
  return (
    <section
      className="relative min-h-[92vh] flex flex-col items-center justify-center overflow-hidden grid-bg"
      aria-labelledby="hero-heading"
    >
      {/* Ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(245,158,11,0.08) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Corner accents */}
      <div className="absolute top-12 left-8 w-16 h-16 border-l-2 border-t-2 border-amber-400/20 rounded-tl-xl" aria-hidden="true" />
      <div className="absolute bottom-12 right-8 w-16 h-16 border-r-2 border-b-2 border-amber-400/20 rounded-br-xl" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center py-24">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20 mb-8 animate-fade-up">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" aria-hidden="true" />
          <span className="text-xs font-mono text-amber-400 tracking-widest uppercase">
            New arrivals — Spring 2025
          </span>
        </div>

        {/* Heading */}
        <h1
          id="hero-heading"
          className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white leading-[1.05] tracking-tight animate-fade-up animate-delay-100"
        >
          Technology
          <br />
          <span
            className="text-gradient"
            style={{
              background: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 40%, #d97706 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            perfected.
          </span>
        </h1>

        {/* Sub-heading */}
        <p className="mt-6 text-lg sm:text-xl text-muted max-w-2xl mx-auto leading-relaxed animate-fade-up animate-delay-200">
          Curated electronics from the world's leading brands — laptops, smartphones,
          studio-grade audio, and precision cameras for every vision.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-fade-up animate-delay-300">
          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-amber-400 text-obsidian-900 font-display font-bold text-base shadow-amber hover:shadow-amber-lg hover:bg-amber-500 active:scale-[0.98] transition-all duration-150"
          >
            Shop All Products
            <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-obsidian-600 text-white font-display font-semibold text-base border border-white/10 hover:border-amber-400/30 hover:bg-obsidian-500 active:scale-[0.98] transition-all duration-150"
          >
            About Voltex
          </Link>
        </div>

        {/* Trust bar */}
        <div className="mt-16 pt-8 border-t border-white/[0.06] grid grid-cols-2 sm:grid-cols-4 gap-6 text-center animate-fade-up animate-delay-400">
          {[
            { value: "50K+", label: "Happy Customers" },
            { value: "16+", label: "Premium Brands" },
            { value: "4.8★", label: "Avg. Rating" },
            { value: "Free", label: "2-Day Shipping" },
          ].map(({ value, label }) => (
            <div key={label}>
              <div className="font-display font-bold text-2xl text-amber-400">
                {value}
              </div>
              <div className="text-xs text-muted mt-1 font-mono">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce" aria-hidden="true">
        <span className="text-[10px] font-mono text-muted tracking-widest uppercase">Scroll</span>
        <svg className="w-4 h-4 text-amber-400/50" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </div>
    </section>
  );
}
