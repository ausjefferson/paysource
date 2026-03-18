import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Search, ArrowRight, Star, Shield, Globe, Zap, TrendingUp, Users } from "lucide-react";
import { VENDORS, CATEGORIES, REVIEWS } from "@/lib/data";
import VendorCard from "@/components/VendorCard";
import StarRating from "@/components/StarRating";

export const metadata: Metadata = {
  title: "PaySource — Payments Infrastructure Vendor Reviews",
  description: "Compare and discover payments infrastructure vendors. Verified reviews from CTOs, heads of payments, and fintech operators on Stripe, Adyen, Checkout.com, and more.",
};

const stats = [
  { icon: Users, label: "Verified Reviews", value: "500+" },
  { icon: Globe, label: "Vendors Listed", value: "100+" },
  { icon: Star, label: "Avg Review Score", value: "4.2" },
  { icon: Shield, label: "Compliance Tracked", value: "12+" },
];

export default function HomePage() {
  const featuredVendors = VENDORS.filter((v) => v.featured).slice(0, 6);
  const recentReviews = REVIEWS.filter((r) => r.status === "approved").slice(0, 3);
  const topRated = [...VENDORS].sort((a, b) => b.avgRating - a.avgRating).slice(0, 5);

  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "PaySource",
            description: "Payments infrastructure vendor reviews and comparisons",
            url: "https://paysource.io",
            potentialAction: {
              "@type": "SearchAction",
              target: "https://paysource.io/browse?q={search_term_string}",
              "query-input": "required name=search_term_string",
            },
          }),
        }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-navy-900 via-navy-800 to-navy-900 text-white pt-20 pb-28 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-500/20 px-4 py-1.5 text-xs font-semibold text-brand-300 ring-1 ring-brand-500/30 mb-8">
            <TrendingUp className="h-3.5 w-3.5" />
            Built for fintech operators evaluating payment infrastructure
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
            Find the right{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-indigo-300">
              payments vendor
            </span>{" "}
            for your stack
          </h1>

          <p className="text-lg text-navy-300 max-w-2xl mx-auto leading-relaxed mb-10">
            Verified, structured reviews from CTOs, heads of payments, and engineering leads.
            Compare uptime, compliance, integration depth, and pricing transparency across every major processor.
          </p>

          {/* Search Bar */}
          <form action="/browse" method="get" className="relative max-w-xl mx-auto mb-4">
            <div className="flex rounded-xl overflow-hidden shadow-xl ring-1 ring-navy-600 bg-white">
              <div className="flex items-center pl-4 pr-2">
                <Search className="h-5 w-5 text-navy-400" />
              </div>
              <input
                type="text"
                name="q"
                placeholder="Search Stripe, Adyen, Checkout.com..."
                className="flex-1 py-4 px-2 text-navy-900 placeholder:text-navy-400 outline-none text-sm bg-transparent"
              />
              <button
                type="submit"
                className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 text-sm font-semibold transition-colors"
              >
                Search
              </button>
            </div>
          </form>

          <p className="text-xs text-navy-400">
            Popular: {" "}
            {["Stripe", "Adyen", "Checkout.com", "Marqeta"].map((name, i) => (
              <span key={name}>
                <Link href={`/vendors/${name.toLowerCase().replace(".", "-").replace(".com", "-com")}`} className="text-navy-300 hover:text-white underline underline-offset-2">
                  {name}
                </Link>
                {i < 3 && <span className="mx-1">·</span>}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-navy-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5 text-brand-600" />
                </div>
                <div>
                  <p className="text-xl font-bold text-navy-900">{value}</p>
                  <p className="text-xs text-navy-500">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-navy-50">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="section-title">Browse by Category</h2>
              <p className="section-sub">Every payments sub-vertical, organized and ranked</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categories/${cat.slug}`}
                className="card p-5 flex items-start gap-4 hover:border-brand-200 hover:shadow-md transition-all group"
              >
                <div className="h-10 w-10 rounded-xl bg-brand-50 flex items-center justify-center shrink-0 group-hover:bg-brand-100 transition-colors">
                  <Zap className="h-5 w-5 text-brand-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-navy-900 group-hover:text-brand-600 transition-colors">{cat.label}</h3>
                    <span className="text-xs text-navy-400 font-medium">{cat.count} vendors</span>
                  </div>
                  <p className="text-sm text-navy-500 mt-1">{cat.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Vendors */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="section-title">Featured Vendors</h2>
              <p className="section-sub">Top-rated platforms trusted by leading fintechs</p>
            </div>
            <Link href="/browse" className="btn-ghost text-sm">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {featuredVendors.map((vendor) => (
              <VendorCard key={vendor.id} vendor={vendor} />
            ))}
          </div>
        </div>
      </section>

      {/* Top Rated + Recent Reviews */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-navy-50">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Top Rated */}
          <div className="lg:col-span-2">
            <h2 className="section-title mb-2">Top Rated</h2>
            <p className="section-sub mb-6">Highest scoring vendors this month</p>
            <div className="space-y-3">
              {topRated.map((vendor, i) => (
                <Link
                  key={vendor.id}
                  href={`/vendors/${vendor.slug}`}
                  className="card flex items-center gap-4 p-4 hover:border-brand-200 hover:shadow-sm transition-all"
                >
                  <span className="text-sm font-bold text-navy-400 w-5 shrink-0">#{i + 1}</span>
                  <div className="h-9 w-9 rounded-lg border border-navy-100 bg-white flex items-center justify-center overflow-hidden shrink-0">
                    <Image
                      src={vendor.logoUrl}
                      alt={vendor.name}
                      width={28}
                      height={28}
                      className="object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-navy-900 text-sm truncate">{vendor.name}</p>
                    <p className="text-xs text-navy-500 truncate">{vendor.categories[0]}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-sm font-bold text-navy-800">{vendor.avgRating.toFixed(1)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Recent Reviews */}
          <div className="lg:col-span-3">
            <div className="flex items-end justify-between mb-6">
              <div>
                <h2 className="section-title">Recent Reviews</h2>
                <p className="section-sub">From verified fintech operators</p>
              </div>
              <Link href="/browse?sort=newest" className="btn-ghost text-sm">
                See all <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="space-y-4">
              {recentReviews.map((review) => (
                <div key={review.id} className="card p-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link href={`/vendors/${VENDORS.find(v=>v.id===review.vendorId)?.slug}`} className="font-semibold text-sm text-brand-600 hover:text-brand-700">
                        {review.vendorName}
                      </Link>
                      <p className="text-xs text-navy-500 mt-0.5">{review.reviewerRole} · {review.reviewerCompanySize}</p>
                    </div>
                    <StarRating rating={review.overallRating} size="sm" showNumber />
                  </div>
                  <p className="text-sm text-navy-700 line-clamp-2 leading-relaxed">{review.likedText}</p>
                  <p className="text-xs text-navy-400">{review.reviewerVertical} · {review.usageDuration} · {review.reviewerRegion}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-brand-600 to-indigo-600 py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Used a payments vendor?</h2>
          <p className="text-brand-100 mb-8 text-lg">
            Share your experience and help other fintech operators make better decisions.
            Reviews are verified and take less than 10 minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/signup" className="bg-white text-brand-700 font-semibold px-8 py-3 rounded-xl hover:bg-brand-50 transition-colors">
              Write a Review
            </Link>
            <Link href="/browse" className="border border-white/30 text-white font-semibold px-8 py-3 rounded-xl hover:bg-white/10 transition-colors">
              Browse Vendors
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
