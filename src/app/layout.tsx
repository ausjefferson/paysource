import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "PaySource — Payments Infrastructure Vendor Reviews",
    template: "%s | PaySource",
  },
  description:
    "The most trusted, structured, and technically detailed source for payments infrastructure vendor reviews. Compare Stripe, Adyen, Checkout.com, Braintree, and more.",
  keywords: ["payments", "payment gateway", "vendor reviews", "fintech", "stripe review", "adyen review", "payment processing"],
  authors: [{ name: "PaySource" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://paysource.io",
    siteName: "PaySource",
    title: "PaySource — Payments Infrastructure Vendor Reviews",
    description: "Compare and review payments infrastructure vendors. Built for fintech operators, CTOs, and heads of payments.",
  },
  twitter: {
    card: "summary_large_image",
    title: "PaySource — Payments Infrastructure Vendor Reviews",
    description: "Compare and review payments infrastructure vendors.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
