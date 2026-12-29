"use client";

import { ArrowLeft, Eye, EyeOff, Loader2, Lock, LogOut } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { BrandMark } from "@/components/brand/rings";
import { AdminButton, AdminField, AdminInput } from "@/components/admin/admin-ui";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";

export function AdminLogin({
  initialError,
  signedInEmail,
  needsSignOut = false,
  notConfigured = false,
}: {
  initialError?: string;
  signedInEmail?: string;
  needsSignOut?: boolean;
  notConfigured?: boolean;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(initialError ?? null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);

    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setError("Supabase environment variables are not configured.");
      return;
    }

    setLoading(true);
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (signInError) {
        setError(signInError.message);
        return;
      }
      router.refresh();
    } catch {
      setError("Unable to sign in right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSignOut() {
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;
    setLoading(true);
    await supabase.auth.signOut();
    setError(null);
    router.refresh();
    setLoading(false);
  }

  return (
    <div className="relative grid min-h-dvh place-items-center overflow-hidden bg-navy px-4 py-12">
      {/* Ambient gold glow matching the hero section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 size-[min(120vw,44rem)] -translate-1/2 bg-[radial-gradient(closest-side,rgb(201_164_92/0.18),rgb(201_164_92/0.06)_55%,transparent)]"
      />

      <div className="relative w-full max-w-md">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-ivory/70 transition-colors hover:text-gold"
        >
          <ArrowLeft className="size-4" />
          Back to Exora Events
        </Link>

        <div className="relative rounded-3xl border border-gold/40 bg-navy-raised/90 p-7 shadow-[0_32px_90px_-30px_rgb(0_0_0/0.8)] backdrop-blur-md sm:p-9">
          <div className="text-center">
            <BrandMark idPrefix="admin-login-mark" className="mx-auto h-16 w-auto" />
            <p className="mt-4 text-xs font-medium tracking-[0.2em] text-gold uppercase">
              Exora Events
            </p>
            <h1 className="mt-2 font-serif text-3xl text-ivory">Admin Sign In</h1>
            <p className="mt-2 text-sm text-ivory/70">
              Manage videos, site copy, packages, links, and enquiries.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-6 rounded-xl border border-gold/45 bg-gold/10 px-4 py-3 text-sm text-ivory"
            >
              {error}
            </div>
          )}

          {needsSignOut ? (
            <div className="mt-6 space-y-4">
              {signedInEmail && (
                <p className="text-center text-sm text-ivory/75">
                  Signed in as <span className="font-medium text-ivory">{signedInEmail}</span>
                </p>
              )}
              <AdminButton
                type="button"
                className="w-full"
                onClick={handleSignOut}
                disabled={loading}
              >
                <LogOut className="size-4" />
                Sign out and try another account
              </AdminButton>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <AdminField label="Email address">
                <AdminInput
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="admin@exoraevents.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading || notConfigured}
                  required
                />
              </AdminField>

              <AdminField label="Password">
                <div className="relative">
                  <AdminInput
                    type={showPassword ? "text" : "password"}
                    name="password"
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading || notConfigured}
                    className="pr-11"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 grid w-11 place-items-center text-ivory/60 transition-colors hover:text-gold"
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </AdminField>

              <AdminButton
                type="submit"
                disabled={loading || notConfigured}
                className="mt-2 h-11.5 w-full"
              >
                {loading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    <Lock className="size-4" />
                    Sign in to Console
                  </>
                )}
              </AdminButton>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
