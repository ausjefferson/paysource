"use client";
import Link from "next/link";
import { useState } from "react";
import { Search, Menu, X, ChevronDown, Zap } from "lucide-react";

const navLinks = [
  {
    label: "Browse",
    href: "/browse",
    children: [
      { label: "All Vendors", href: "/browse" },
      { label: "Payment Gateways", href: "/categories/payment-gateways" },
      { label: "Acquiring", href: "/categories/acquiring" },
      { label: "Orchestration", href: "/categories/orchestration" },
      { label: "Issuing", href: "/categories/issuing" },
      { label: "Payouts", href: "/categories/payouts" },
      { label: "Fraud & Risk", href: "/categories/fraud-and-risk" },
    ],
  },
  { label: "Compare", href: "/compare" },
  { label: "Reviews", href: "/browse?sort=top-rated" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-navy-200 shadow-sm">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-navy-900 text-lg tracking-tight">
              PaySource
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label} className="relative">
                  <button
                    className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-navy-600 hover:bg-navy-50 hover:text-navy-900 transition-colors"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    {link.label}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                  {dropdownOpen && (
                    <div
                      className="absolute left-0 top-full mt-1 w-52 rounded-xl bg-white shadow-lg ring-1 ring-navy-200 py-2"
                      onMouseEnter={() => setDropdownOpen(true)}
                      onMouseLeave={() => setDropdownOpen(false)}
                    >
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-navy-600 hover:bg-navy-50 hover:text-navy-900"
                          onClick={() => setDropdownOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-navy-600 hover:bg-navy-50 hover:text-navy-900 transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/browse" className="flex items-center gap-1.5 px-3 py-2 text-sm text-navy-600 hover:text-navy-900 transition-colors">
              <Search className="h-4 w-4" />
              Search
            </Link>
            <Link href="/login" className="btn-ghost text-sm">
              Sign in
            </Link>
            <Link href="/signup" className="btn-primary text-sm">
              Write a Review
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg text-navy-600 hover:bg-navy-50"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-navy-100 py-4 space-y-1">
            <Link href="/browse" className="block px-4 py-2 text-sm font-medium text-navy-700 hover:bg-navy-50 rounded-lg">Browse Vendors</Link>
            <Link href="/compare" className="block px-4 py-2 text-sm font-medium text-navy-700 hover:bg-navy-50 rounded-lg">Compare</Link>
            <Link href="/categories/payment-gateways" className="block px-4 py-2 text-sm text-navy-500 hover:bg-navy-50 rounded-lg pl-7">Payment Gateways</Link>
            <Link href="/categories/issuing" className="block px-4 py-2 text-sm text-navy-500 hover:bg-navy-50 rounded-lg pl-7">Issuing</Link>
            <Link href="/categories/payouts" className="block px-4 py-2 text-sm text-navy-500 hover:bg-navy-50 rounded-lg pl-7">Payouts</Link>
            <div className="pt-3 border-t border-navy-100 flex flex-col gap-2 px-4">
              <Link href="/login" className="btn-secondary w-full justify-center">Sign in</Link>
              <Link href="/signup" className="btn-primary w-full justify-center">Write a Review</Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
