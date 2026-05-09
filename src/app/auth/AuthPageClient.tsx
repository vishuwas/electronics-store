"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";

// ─── Types ────────────────────────────────────────────────────────────────────

type AuthTab = "login" | "register";

interface FieldError {
  email?: string;
  password?: string;
  name?: string;
  general?: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function InputField({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  error,
  autoComplete,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  error?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-[#e8e8ed]">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`input-base w-full rounded-xl px-4 py-3 text-sm ${
          error ? "border-red-500/60 focus:border-red-500" : ""
        }`}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

// ─── Demo Credentials Banner ───────────────────────────────────────────────────

function DemoCredentials() {
  return (
    <div className="rounded-xl border border-[#f59e0b]/20 bg-[#f59e0b]/[0.05] p-4">
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#f59e0b]">
        Demo Credentials
      </p>
      <ul className="space-y-1 font-mono text-xs text-[#8b8b9a]">
        <li>
          <span className="text-[#e8e8ed]">demo@voltex.io</span> /{" "}
          <span className="text-[#e8e8ed]">demo1234</span>
        </li>
        <li>
          <span className="text-[#e8e8ed]">admin@voltex.io</span> /{" "}
          <span className="text-[#e8e8ed]">admin1234</span>
        </li>
      </ul>
    </div>
  );
}

// ─── Login Form ────────────────────────────────────────────────────────────────

function LoginForm() {
  const { login, isLoading } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FieldError>({});

  const validate = (): boolean => {
    const errs: FieldError = {};
    if (!email) errs.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = "Enter a valid email.";
    if (!password) errs.password = "Password is required.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const result = await login(email, password);
    if (result.success) {
      router.push("/");
    } else {
      setErrors({ general: result.error ?? "Login failed." });
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {errors.general && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
        >
          {errors.general}
        </div>
      )}

      <InputField
        id="login-email"
        label="Email address"
        type="email"
        value={email}
        onChange={setEmail}
        placeholder="you@example.com"
        autoComplete="email"
        error={errors.email}
      />

      <InputField
        id="login-password"
        label="Password"
        type="password"
        value={password}
        onChange={setPassword}
        placeholder="••••••••"
        autoComplete="current-password"
        error={errors.password}
      />

      <div className="text-right">
        <button type="button" className="text-xs text-[#8b8b9a] hover:text-[#f59e0b]">
          Forgot password?
        </button>
      </div>

      <Button type="submit" variant="primary" size="lg" fullWidth isLoading={isLoading}>
        {isLoading ? "Signing in…" : "Sign In"}
      </Button>
    </form>
  );
}

// ─── Register Form ─────────────────────────────────────────────────────────────

function RegisterForm({ onSwitch }: { onSwitch: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FieldError>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const errs: FieldError = {};
    if (!name.trim()) errs.name = "Name is required.";
    if (!email) errs.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = "Enter a valid email.";
    if (!password || password.length < 8)
      errs.password = "Password must be at least 8 characters.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // Simulate registration delay
    await new Promise((r) => setTimeout(r, 600));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="py-6 text-center">
        <div className="mb-4 text-4xl">✅</div>
        <h3 className="mb-2 font-display text-xl font-bold text-[#e8e8ed]">
          Account Created!
        </h3>
        <p className="mb-6 text-sm text-[#8b8b9a]">
          This is a demo — use the sign-in tab with demo credentials to log in.
        </p>
        <Button variant="primary" size="md" onClick={onSwitch}>
          Go to Sign In
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <InputField
        id="reg-name"
        label="Full name"
        value={name}
        onChange={setName}
        placeholder="Alex Rivera"
        autoComplete="name"
        error={errors.name}
      />
      <InputField
        id="reg-email"
        label="Email address"
        type="email"
        value={email}
        onChange={setEmail}
        placeholder="you@example.com"
        autoComplete="email"
        error={errors.email}
      />
      <InputField
        id="reg-password"
        label="Password"
        type="password"
        value={password}
        onChange={setPassword}
        placeholder="Min. 8 characters"
        autoComplete="new-password"
        error={errors.password}
      />

      <Button type="submit" variant="primary" size="lg" fullWidth>
        Create Account
      </Button>
    </form>
  );
}

// ─── Guest Banner ──────────────────────────────────────────────────────────────

function GuestBanner() {
  const router = useRouter();
  return (
    <div className="mt-6 rounded-xl border border-white/[0.07] bg-[#1a1a1f] p-4">
      <p className="mb-3 text-sm text-[#8b8b9a]">
        <span className="font-semibold text-[#e8e8ed]">Shopping as guest?</span>{" "}
        You can still browse and add items to your cart — no account needed.
      </p>
      <button
        onClick={() => router.push("/products")}
        className="text-sm font-medium text-[#f59e0b] hover:underline"
      >
        Continue browsing →
      </button>
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────

export function AuthPageClient() {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<AuthTab>("login");

  // Redirect if already logged in
  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/");
    }
  }, [isAuthenticated, router]);

  if (isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0b]">
        <p className="text-[#8b8b9a]">Redirecting…</p>
      </div>
    );
  }

  return (
    <div className="grid min-h-screen place-items-center bg-[#0a0a0b] px-4 py-16 grid-bg">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f59e0b]">
              <svg className="h-5 w-5 text-black" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </span>
            <span className="font-display text-xl font-bold text-[#e8e8ed]">Voltex</span>
          </Link>
          <p className="mt-3 text-sm text-[#8b8b9a]">
            Premium electronics, delivered to your door.
          </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-white/[0.07] bg-[#111114] p-6 shadow-card sm:p-8">
          {/* Tabs */}
          <div
            role="tablist"
            aria-label="Authentication options"
            className="mb-6 flex rounded-xl bg-[#1a1a1f] p-1"
          >
            {(["login", "register"] as AuthTab[]).map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`flex-1 rounded-lg py-2 text-sm font-medium transition-all ${
                  tab === t
                    ? "bg-[#111114] text-[#e8e8ed] shadow-sm"
                    : "text-[#8b8b9a] hover:text-[#e8e8ed]"
                }`}
              >
                {t === "login" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          {/* Demo credentials (login tab only) */}
          {tab === "login" && <div className="mb-5"><DemoCredentials /></div>}

          {/* Form */}
          {tab === "login" ? (
            <LoginForm />
          ) : (
            <RegisterForm onSwitch={() => setTab("login")} />
          )}

          {/* Guest flow */}
          <GuestBanner />
        </div>

        {/* Back link */}
        <p className="mt-6 text-center text-sm text-[#8b8b9a]">
          <Link href="/" className="hover:text-[#f59e0b]">
            ← Back to store
          </Link>
        </p>
      </div>
    </div>
  );
}
