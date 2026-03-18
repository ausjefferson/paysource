import type { Metadata } from "next";
import Link from "next/link";
import { Zap, BadgeCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Create Account — PaySource",
  description: "Join PaySource to write verified reviews of payments infrastructure vendors.",
};

const benefits = [
  "Write and publish verified reviews",
  "Save vendors and build shortlists",
  "Get notified when vendors respond",
  "Access exclusive vendor comparisons",
];

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-navy-50 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left: Benefits */}
        <div className="hidden lg:block">
          <Link href="/" className="inline-flex items-center gap-2 mb-8">
            <div className="h-9 w-9 rounded-xl bg-brand-600 flex items-center justify-center">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-navy-900 text-xl">PaySource</span>
          </Link>
          <h2 className="text-3xl font-bold text-navy-900 mb-4">
            The payments community trusts PaySource
          </h2>
          <p className="text-navy-500 mb-8 leading-relaxed">
            Verified reviews from real fintech operators. Join 2,000+ CTOs, heads of payments, and engineering leads who use PaySource to evaluate vendors.
          </p>
          <ul className="space-y-3">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-3">
                <div className="h-6 w-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                  <BadgeCheck className="h-4 w-4 text-emerald-500" />
                </div>
                <span className="text-navy-700 text-sm">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Form */}
        <div>
          <div className="text-center mb-6 lg:hidden">
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <div className="h-9 w-9 rounded-xl bg-brand-600 flex items-center justify-center">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-navy-900 text-xl">PaySource</span>
            </Link>
          </div>

          <div className="card p-8">
            <h1 className="text-2xl font-bold text-navy-900 mb-1">Create your account</h1>
            <p className="text-navy-500 text-sm mb-6">Free. No credit card required.</p>

            <button className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border border-navy-200 bg-white text-navy-700 font-medium text-sm hover:bg-navy-50 transition-colors shadow-sm mb-5">
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Sign up with Google
            </button>

            <div className="flex items-center gap-3 mb-5">
              <div className="flex-1 h-px bg-navy-200" />
              <span className="text-xs text-navy-400 font-medium">or</span>
              <div className="flex-1 h-px bg-navy-200" />
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1.5">First name</label>
                  <input
                    type="text"
                    required
                    placeholder="Alex"
                    className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 placeholder:text-navy-300 outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1.5">Last name</label>
                  <input
                    type="text"
                    required
                    placeholder="Chen"
                    className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 placeholder:text-navy-300 outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1.5">Work email</label>
                <input
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 placeholder:text-navy-300 outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1.5">Job title</label>
                <input
                  type="text"
                  required
                  placeholder="Head of Payments"
                  className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 placeholder:text-navy-300 outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1.5">Password</label>
                <input
                  type="password"
                  required
                  minLength={8}
                  placeholder="8+ characters"
                  className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 placeholder:text-navy-300 outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
              </div>

              <div className="flex items-start gap-2 pt-1">
                <input type="checkbox" required id="terms" className="mt-0.5 accent-brand-600" />
                <label htmlFor="terms" className="text-xs text-navy-500 leading-relaxed">
                  I agree to PaySource&apos;s{" "}
                  <Link href="/terms" className="text-brand-600 hover:underline">Terms of Service</Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="text-brand-600 hover:underline">Privacy Policy</Link>
                </label>
              </div>

              <button type="submit" className="btn-primary w-full justify-center py-3 text-base">
                Create account
              </button>
            </form>

            <p className="text-center text-sm text-navy-500 mt-5">
              Already have an account?{" "}
              <Link href="/login" className="text-brand-600 font-medium hover:text-brand-700">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
