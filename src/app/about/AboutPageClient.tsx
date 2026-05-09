"use client";

import React, { useState } from "react";
import type { ContactFormData } from "@/types";
import { Button } from "@/components/ui/Button";

// ─── Stats ─────────────────────────────────────────────────────────────────────

const STATS = [
  { value: "50K+", label: "Happy Customers" },
  { value: "1,200+", label: "Products Listed" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "24/7", label: "Customer Support" },
];

// ─── Team ──────────────────────────────────────────────────────────────────────

const TEAM = [
  {
    name: "Maya Chen",
    role: "CEO & Co-founder",
    bio: "Former Apple product lead with 15 years in consumer electronics.",
    initials: "MC",
    color: "#f59e0b",
  },
  {
    name: "Jordan Kim",
    role: "CTO & Co-founder",
    bio: "Ex-Google engineer passionate about accessible tech infrastructure.",
    initials: "JK",
    color: "#06b6d4",
  },
  {
    name: "Priya Nair",
    role: "Head of Curation",
    bio: "Award-winning product reviewer ensuring every item meets our standard.",
    initials: "PN",
    color: "#8b5cf6",
  },
  {
    name: "Sam Okafor",
    role: "Customer Experience",
    bio: "Building support systems that treat every customer like family.",
    initials: "SO",
    color: "#10b981",
  },
];

// ─── Values ────────────────────────────────────────────────────────────────────

const VALUES = [
  {
    icon: "⚡",
    title: "Performance First",
    desc: "We only stock products that meet rigorous performance benchmarks — no compromises.",
  },
  {
    icon: "🔍",
    title: "Transparent Reviews",
    desc: "Honest, in-depth specs and community reviews before you buy.",
  },
  {
    icon: "🌍",
    title: "Sustainable Sourcing",
    desc: "We partner with brands committed to responsible manufacturing practices.",
  },
  {
    icon: "🛡️",
    title: "Guaranteed Quality",
    desc: "Every product comes with our 30-day satisfaction guarantee, no questions asked.",
  },
];

// ─── Contact Form ──────────────────────────────────────────────────────────────

function ContactForm() {
  const [form, setForm] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const update = (field: keyof ContactFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const validate = (): boolean => {
    const errs: Partial<ContactFormData> = {};
    if (!form.name.trim()) errs.name = "Name is required.";
    if (!form.email) errs.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Enter a valid email.";
    if (!form.subject) errs.subject = "Please select a subject.";
    if (!form.message.trim() || form.message.length < 20)
      errs.message = "Message must be at least 20 characters.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1000));
    setStatus("sent");
  };

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-10 text-center">
        <div className="mb-3 text-4xl">✅</div>
        <h3 className="mb-2 font-display text-xl font-bold text-[#e8e8ed]">Message Sent!</h3>
        <p className="text-sm text-[#8b8b9a]">
          We&apos;ll get back to you within 24 hours. Check your inbox for a confirmation.
        </p>
        <button
          onClick={() => {
            setForm({ name: "", email: "", subject: "", message: "" });
            setStatus("idle");
          }}
          className="mt-5 text-sm font-medium text-[#f59e0b] hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-sm font-medium text-[#e8e8ed]">
            Full Name
          </label>
          <input
            id="cf-name"
            type="text"
            value={form.name}
            onChange={update("name")}
            placeholder="Your name"
            autoComplete="name"
            className={`input-base w-full rounded-xl px-4 py-3 text-sm ${
              errors.name ? "border-red-500/60" : ""
            }`}
            aria-invalid={!!errors.name}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-400">{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-sm font-medium text-[#e8e8ed]">
            Email Address
          </label>
          <input
            id="cf-email"
            type="email"
            value={form.email}
            onChange={update("email")}
            placeholder="you@example.com"
            autoComplete="email"
            className={`input-base w-full rounded-xl px-4 py-3 text-sm ${
              errors.email ? "border-red-500/60" : ""
            }`}
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-400">{errors.email}</p>
          )}
        </div>
      </div>

      {/* Subject */}
      <div>
        <label htmlFor="cf-subject" className="mb-1.5 block text-sm font-medium text-[#e8e8ed]">
          Subject
        </label>
        <select
          id="cf-subject"
          value={form.subject}
          onChange={update("subject")}
          className={`input-base w-full rounded-xl px-4 py-3 text-sm ${
            errors.subject ? "border-red-500/60" : ""
          }`}
          aria-invalid={!!errors.subject}
        >
          <option value="">Select a topic…</option>
          <option value="order">Order / Shipping</option>
          <option value="returns">Returns & Refunds</option>
          <option value="product">Product Question</option>
          <option value="partnership">Business / Partnership</option>
          <option value="other">Other</option>
        </select>
        {errors.subject && (
          <p className="mt-1 text-xs text-red-400">{errors.subject}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="cf-message" className="mb-1.5 block text-sm font-medium text-[#e8e8ed]">
          Message
        </label>
        <textarea
          id="cf-message"
          rows={5}
          value={form.message}
          onChange={update("message")}
          placeholder="Tell us how we can help…"
          className={`input-base w-full resize-none rounded-xl px-4 py-3 text-sm ${
            errors.message ? "border-red-500/60" : ""
          }`}
          aria-invalid={!!errors.message}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-400">{errors.message}</p>
        )}
        <p className="mt-1 text-right text-xs text-[#8b8b9a]">
          {form.message.length} / 1000
        </p>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        isLoading={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────

export function AboutPageClient() {
  return (
    <div className="bg-[#0a0a0b]">
      {/* ── Hero ────────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-white/[0.07] px-4 py-24 sm:px-6 lg:px-8">
        {/* Grid bg */}
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" aria-hidden="true" />
        {/* Glow */}
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f59e0b]/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-3xl text-center">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-[#f59e0b]">
            Our Story
          </p>
          <h1 className="mb-6 font-display text-4xl font-bold text-[#e8e8ed] sm:text-5xl lg:text-6xl">
            Technology, Elevated
          </h1>
          <p className="text-lg leading-relaxed text-[#8b8b9a]">
            Voltex was born from a simple frustration: too many electronics stores
            prioritised quantity over quality. We set out to build something different — a curated
            destination where every product earns its place.
          </p>
        </div>
      </section>

      {/* ── Stats ───────────────────────────────────────────────────────────── */}
      <section
        className="border-b border-white/[0.07] px-4 py-16 sm:px-6 lg:px-8"
        aria-label="Company statistics"
      >
        <ul className="mx-auto grid max-w-5xl grid-cols-2 gap-6 lg:grid-cols-4">
          {STATS.map(({ value, label }) => (
            <li
              key={label}
              className="rounded-2xl border border-white/[0.07] bg-[#111114] p-6 text-center"
            >
              <p className="font-display text-3xl font-bold text-[#f59e0b]">{value}</p>
              <p className="mt-1 text-sm text-[#8b8b9a]">{label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Mission ─────────────────────────────────────────────────────────── */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#f59e0b]">
                Our Mission
              </p>
              <h2 className="mb-5 font-display text-3xl font-bold text-[#e8e8ed] sm:text-4xl">
                We believe great tech shouldn&apos;t be complicated to find
              </h2>
              <p className="mb-4 text-[#8b8b9a]">
                Every product in the Voltex catalogue has been hands-on tested by our expert team.
                We benchmark, we break things, and we only list what we&apos;d buy ourselves.
              </p>
              <p className="text-[#8b8b9a]">
                From students buying their first laptop to professionals building the ultimate
                workstation — Voltex is here to guide the decision with honest, expert advice.
              </p>
            </div>

            {/* Values grid */}
            <ul className="grid grid-cols-2 gap-4">
              {VALUES.map(({ icon, title, desc }) => (
                <li
                  key={title}
                  className="rounded-2xl border border-white/[0.07] bg-[#111114] p-5"
                >
                  <span className="mb-3 block text-2xl" aria-hidden="true">
                    {icon}
                  </span>
                  <h3 className="mb-1.5 font-display text-sm font-bold text-[#e8e8ed]">
                    {title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#8b8b9a]">{desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Team ────────────────────────────────────────────────────────────── */}
      <section
        className="border-t border-white/[0.07] bg-[#111114] px-4 py-20 sm:px-6 lg:px-8"
        aria-labelledby="team-heading"
      >
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#f59e0b]">
              The People
            </p>
            <h2
              id="team-heading"
              className="font-display text-3xl font-bold text-[#e8e8ed] sm:text-4xl"
            >
              Meet the Team
            </h2>
          </div>

          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map(({ name, role, bio, initials, color }) => (
              <li
                key={name}
                className="rounded-2xl border border-white/[0.07] bg-[#0a0a0b] p-6 text-center"
              >
                {/* Avatar */}
                <div
                  className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl font-display text-xl font-bold"
                  style={{ backgroundColor: `${color}20`, color }}
                  aria-hidden="true"
                >
                  {initials}
                </div>
                <h3 className="mb-0.5 font-display font-bold text-[#e8e8ed]">{name}</h3>
                <p className="mb-3 text-xs text-[#f59e0b]">{role}</p>
                <p className="text-xs leading-relaxed text-[#8b8b9a]">{bio}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Contact ──────────────────────────────────────────────────────────── */}
      <section
        className="border-t border-white/[0.07] px-4 py-20 sm:px-6 lg:px-8"
        aria-labelledby="contact-heading"
        id="contact"
      >
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:items-start">
            {/* Info column */}
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#f59e0b]">
                Get In Touch
              </p>
              <h2
                id="contact-heading"
                className="mb-5 font-display text-3xl font-bold text-[#e8e8ed] sm:text-4xl"
              >
                We&apos;d love to hear from you
              </h2>
              <p className="mb-8 text-[#8b8b9a]">
                Have a question about a product, need help with an order, or just want to say hi?
                Our team responds within 24 hours on business days.
              </p>

              <address className="not-italic">
                <ul className="space-y-4">
                  {[
                    { label: "Email", value: "hello@voltex.io", icon: "📧" },
                    { label: "Phone", value: "+1 (800) 865-8392", icon: "📞" },
                    { label: "Address", value: "128 Market St, San Francisco, CA 94105", icon: "📍" },
                    { label: "Hours", value: "Mon–Fri, 9 AM – 6 PM PST", icon: "🕘" },
                  ].map(({ label, value, icon }) => (
                    <li key={label} className="flex items-start gap-3">
                      <span className="mt-0.5 text-lg" aria-hidden="true">
                        {icon}
                      </span>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-[#f59e0b]">
                          {label}
                        </p>
                        <p className="text-sm text-[#e8e8ed]">{value}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </address>
            </div>

            {/* Form column */}
            <div className="rounded-2xl border border-white/[0.07] bg-[#111114] p-6 sm:p-8">
              <h3 className="mb-6 font-display text-xl font-bold text-[#e8e8ed]">
                Send a Message
              </h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
