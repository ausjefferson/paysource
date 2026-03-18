import Link from "next/link";
import { Zap } from "lucide-react";

const footerLinks = {
  "Browse": [
    { label: "All Vendors", href: "/browse" },
    { label: "Payment Gateways", href: "/categories/payment-gateways" },
    { label: "Acquiring", href: "/categories/acquiring" },
    { label: "Issuing", href: "/categories/issuing" },
    { label: "Payouts", href: "/categories/payouts" },
    { label: "Fraud & Risk", href: "/categories/fraud-and-risk" },
  ],
  "Platform": [
    { label: "Compare Vendors", href: "/compare" },
    { label: "Write a Review", href: "/signup" },
    { label: "Claim Your Profile", href: "/vendors/claim" },
  ],
  "Company": [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-navy-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500">
                <Zap className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-white text-lg">PaySource</span>
            </Link>
            <p className="text-sm text-navy-400 max-w-xs leading-relaxed">
              The most trusted, structured, and technically detailed source for payments infrastructure vendor reviews — built for fintech operators.
            </p>
            <p className="mt-6 text-xs text-navy-500">
              © {new Date().getFullYear()} PaySource. All rights reserved.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-navy-400 mb-4">{section}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-navy-400 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
