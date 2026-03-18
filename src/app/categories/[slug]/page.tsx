import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Filter } from "lucide-react";
import { CATEGORIES, getVendorsByCategory } from "@/lib/data";
import VendorCard from "@/components/VendorCard";

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return {};
  return {
    title: `Best ${cat.label} Software — Reviews & Comparisons`,
    description: `Compare the best ${cat.label.toLowerCase()} vendors. Verified reviews from fintech operators covering integration, compliance, pricing, and support.`,
    openGraph: {
      title: `Best ${cat.label} Software`,
      description: `${cat.count}+ vendors reviewed by fintech operators.`,
    },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) notFound();

  const vendors = getVendorsByCategory(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Best ${cat.label} Software`,
    description: cat.description,
    numberOfItems: vendors.length,
    itemListElement: vendors.map((v, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: v.name,
      url: `https://paysource.io/vendors/${v.slug}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Header */}
      <div className="bg-gradient-to-b from-navy-900 to-navy-800 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <nav className="flex items-center gap-2 text-xs text-navy-400 mb-6">
            <Link href="/" className="hover:text-navy-200">Home</Link>
            <span>/</span>
            <Link href="/browse" className="hover:text-navy-200">Categories</Link>
            <span>/</span>
            <span className="text-navy-200">{cat.label}</span>
          </nav>
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl font-bold mb-4">
              Best {cat.label} Software
            </h1>
            <p className="text-navy-300 text-lg leading-relaxed mb-6">{cat.description}</p>
            <div className="flex items-center gap-4">
              <span className="badge bg-white/10 text-white ring-0 text-sm px-3 py-1">
                {vendors.length} vendors
              </span>
              <Link href="/compare" className="text-brand-300 hover:text-white text-sm flex items-center gap-1 transition-colors">
                Compare side-by-side <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar: Other Categories */}
          <aside className="lg:w-56 shrink-0">
            <div className="card p-4">
              <p className="text-xs font-semibold text-navy-500 uppercase tracking-wider mb-3">All Categories</p>
              <nav className="space-y-1">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/categories/${c.slug}`}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                      c.slug === slug
                        ? "bg-brand-50 text-brand-700 font-medium"
                        : "text-navy-600 hover:bg-navy-50 hover:text-navy-900"
                    }`}
                  >
                    <span>{c.label}</span>
                    <span className="text-xs text-navy-400">{c.count}</span>
                  </Link>
                ))}
              </nav>
              <div className="mt-4 pt-4 border-t border-navy-100">
                <Link href="/browse" className="text-xs text-brand-600 hover:text-brand-700 flex items-center gap-1">
                  <Filter className="h-3 w-3" /> Advanced filters
                </Link>
              </div>
            </div>
          </aside>

          {/* Vendor Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-navy-600">
                <span className="font-semibold text-navy-900">{vendors.length}</span> {cat.label.toLowerCase()} vendors, ranked by review score
              </p>
              <Link href={`/compare?category=${slug}`} className="btn-secondary text-sm">
                Compare vendors
              </Link>
            </div>

            {vendors.length > 0 ? (
              <div className="space-y-5">
                {vendors.map((vendor, i) => (
                  <div key={vendor.id} className="flex gap-4 items-start">
                    <div className="h-8 w-8 rounded-full bg-navy-100 flex items-center justify-center text-sm font-bold text-navy-500 shrink-0 mt-5">
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <VendorCard vendor={vendor} />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="card p-16 text-center">
                <p className="text-navy-500">No vendors found in this category yet.</p>
                <Link href="/browse" className="btn-primary mt-4 inline-flex">Browse all vendors</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
