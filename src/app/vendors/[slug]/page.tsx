import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Globe, Shield, CheckCircle2, ExternalLink, Star, MessageSquarePlus,
  Code2, Clock, HeadphonesIcon, Building, CreditCard, Zap, ArrowRight
} from "lucide-react";
import { VENDORS, getVendorBySlug, getReviewsByVendor } from "@/lib/data";
import { pricingLabel, companySizeLabel, ratingLabel } from "@/lib/utils";
import StarRating from "@/components/StarRating";
import ReviewCard from "@/components/ReviewCard";
import VendorCard from "@/components/VendorCard";

export async function generateStaticParams() {
  return VENDORS.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const vendor = getVendorBySlug(slug);
  if (!vendor) return {};
  return {
    title: `${vendor.name} Reviews & Pricing — Payments Infrastructure`,
    description: `Read verified reviews of ${vendor.name}. Rated ${vendor.avgRating}/5 from ${vendor.reviewCount} fintech operators. Compare integration, docs, uptime, support, and pricing.`,
    openGraph: {
      title: `${vendor.name} Reviews`,
      description: `${vendor.avgRating}/5 · ${vendor.reviewCount} reviews · ${vendor.categories.join(", ")}`,
      images: [{ url: vendor.logoUrl }],
    },
  };
}

const subRatingKeys = [
  { key: "integrationRating", label: "Ease of Integration" },
  { key: "docsRating", label: "Documentation" },
  { key: "uptimeRating", label: "Uptime & Reliability" },
  { key: "supportRating", label: "Support Quality" },
  { key: "pricingRating", label: "Pricing Transparency" },
  { key: "complianceRating", label: "Compliance Support" },
] as const;

export default async function VendorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const vendor = getVendorBySlug(slug);
  if (!vendor) notFound();

  const reviews = getReviewsByVendor(vendor.id);
  const relatedVendors = VENDORS.filter((v) =>
    v.id !== vendor.id && v.categories.some((c) => vendor.categories.includes(c))
  ).slice(0, 3);

  // Aggregate sub-ratings from reviews
  const subRatingAvgs = subRatingKeys.map(({ key, label }) => {
    const vals = reviews.map((r) => r[key]).filter(Boolean) as number[];
    const avg = vals.length > 0 ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
    return { key, label, avg };
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: vendor.name,
    description: vendor.description,
    url: vendor.website,
    image: vendor.logoUrl,
    aggregateRating: vendor.reviewCount > 0 ? {
      "@type": "AggregateRating",
      ratingValue: vendor.avgRating,
      reviewCount: vendor.reviewCount,
      bestRating: 5,
      worstRating: 1,
    } : undefined,
    review: reviews.slice(0, 5).map((r) => ({
      "@type": "Review",
      reviewRating: { "@type": "Rating", ratingValue: r.overallRating },
      author: { "@type": "Person", name: r.reviewerName },
      reviewBody: r.likedText,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-white border-b border-navy-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-navy-400 mb-6">
            <Link href="/" className="hover:text-navy-700">Home</Link>
            <span>/</span>
            <Link href="/browse" className="hover:text-navy-700">Vendors</Link>
            <span>/</span>
            <span className="text-navy-700 font-medium">{vendor.name}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-start gap-8">
            {/* Main Info */}
            <div className="flex-1">
              <div className="flex items-start gap-5">
                <div className="h-16 w-16 rounded-2xl border border-navy-100 bg-white flex items-center justify-center overflow-hidden shrink-0 shadow-sm">
                  <Image src={vendor.logoUrl} alt={vendor.name} width={52} height={52} className="object-contain" />
                </div>
                <div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <h1 className="text-3xl font-bold text-navy-900">{vendor.name}</h1>
                    {vendor.featured && <span className="badge-blue">Featured</span>}
                  </div>
                  <p className="text-navy-500 text-sm mt-1">
                    {vendor.hqCountry} · Founded {vendor.foundedYear} · {vendor.website && (
                      <a href={vendor.website} target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:text-brand-700 inline-flex items-center gap-1">
                        Visit website <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {vendor.categories.map((cat) => (
                      <span key={cat} className="badge-blue">{cat}</span>
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-navy-700 leading-relaxed mt-6 text-sm max-w-3xl">{vendor.description}</p>
            </div>

            {/* Rating Box */}
            <div className="lg:w-72 card p-5 shrink-0">
              <div className="text-center mb-4">
                <p className="text-5xl font-bold text-navy-900">{vendor.avgRating.toFixed(1)}</p>
                <StarRating rating={vendor.avgRating} size="lg" className="justify-center mt-2" />
                <p className="text-sm text-navy-500 mt-1">{ratingLabel(vendor.avgRating)}</p>
                <p className="text-xs text-navy-400 mt-0.5">{vendor.reviewCount} verified reviews</p>
              </div>

              {/* Sub-rating bars */}
              <div className="space-y-2">
                {subRatingAvgs.map(({ key, label, avg }) => (
                  <div key={key} className="flex items-center gap-2">
                    <span className="text-xs text-navy-500 w-28 shrink-0">{label}</span>
                    <div className="flex-1 h-1.5 rounded-full bg-navy-100">
                      <div
                        className="h-full rounded-full bg-brand-500"
                        style={{ width: avg > 0 ? `${(avg / 5) * 100}%` : "0%" }}
                      />
                    </div>
                    <span className="text-xs font-medium text-navy-700 w-6 shrink-0">{avg > 0 ? avg.toFixed(1) : "—"}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-2">
                <Link href={`/vendors/${vendor.slug}/review`} className="btn-primary w-full justify-center">
                  <MessageSquarePlus className="h-4 w-4" />
                  Write a Review
                </Link>
                <Link href={`/compare?vendors=${vendor.slug}`} className="btn-secondary w-full justify-center">
                  Compare
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Reviews */}
          <div className="lg:col-span-2 space-y-8">
            {/* Reviews Section */}
            <section>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold text-navy-900">Customer Reviews</h2>
                <Link href={`/vendors/${vendor.slug}/review`} className="btn-ghost text-sm">
                  Add yours <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              {reviews.length > 0 ? (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <ReviewCard key={review.id} review={review} />
                  ))}
                </div>
              ) : (
                <div className="card p-10 text-center">
                  <Star className="h-10 w-10 text-navy-200 mx-auto mb-3" />
                  <p className="text-navy-600 font-medium">No reviews yet</p>
                  <p className="text-navy-400 text-sm mt-1">Be the first to review {vendor.name}</p>
                  <Link href={`/vendors/${vendor.slug}/review`} className="btn-primary mt-4 inline-flex">
                    Write a Review
                  </Link>
                </div>
              )}
            </section>

            {/* Related Vendors */}
            {relatedVendors.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-navy-900 mb-5">Similar Vendors</h2>
                <div className="space-y-4">
                  {relatedVendors.map((v) => (
                    <VendorCard key={v.id} vendor={v} compact />
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right: Vendor Details */}
          <div className="space-y-5">
            {/* Pricing */}
            <div className="card p-5">
              <h3 className="font-semibold text-navy-800 mb-3 flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-brand-500" /> Pricing Model
              </h3>
              <p className="text-sm font-medium text-navy-700">{pricingLabel(vendor.pricingModel)}</p>
              <p className="text-xs text-navy-400 mt-1">Uptime SLA: {vendor.uptimeSla}</p>
            </div>

            {/* Coverage */}
            <div className="card p-5">
              <h3 className="font-semibold text-navy-800 mb-3 flex items-center gap-2">
                <Globe className="h-4 w-4 text-brand-500" /> Global Coverage
              </h3>
              <div className="space-y-2">
                <div>
                  <p className="text-xs font-medium text-navy-500 mb-1.5">Regions</p>
                  <div className="flex flex-wrap gap-1.5">
                    {vendor.regions.map((r) => <span key={r} className="badge-gray">{r}</span>)}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-medium text-navy-500 mb-1.5 mt-3">Currencies</p>
                  <div className="flex flex-wrap gap-1.5">
                    {vendor.currencies.map((c) => <span key={c} className="badge-gray">{c}</span>)}
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="card p-5">
              <h3 className="font-semibold text-navy-800 mb-3 flex items-center gap-2">
                <Zap className="h-4 w-4 text-brand-500" /> Payment Methods
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {vendor.paymentMethods.map((m) => <span key={m} className="badge-blue">{m}</span>)}
              </div>
            </div>

            {/* Compliance */}
            <div className="card p-5">
              <h3 className="font-semibold text-navy-800 mb-3 flex items-center gap-2">
                <Shield className="h-4 w-4 text-brand-500" /> Certifications
              </h3>
              <div className="space-y-1.5">
                {vendor.certifications.map((c) => (
                  <div key={c} className="flex items-center gap-2 text-sm text-navy-700">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    {c}
                  </div>
                ))}
              </div>
            </div>

            {/* API & Integrations */}
            <div className="card p-5">
              <h3 className="font-semibold text-navy-800 mb-3 flex items-center gap-2">
                <Code2 className="h-4 w-4 text-brand-500" /> API & SDKs
              </h3>
              <div className="space-y-1.5 text-sm text-navy-700 mb-3">
                {vendor.api.rest && <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" />REST API</div>}
                {vendor.api.graphql && <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" />GraphQL API</div>}
                {vendor.api.webhooks && <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" />Webhooks</div>}
              </div>
              <p className="text-xs font-medium text-navy-500 mb-1.5">SDK Languages</p>
              <div className="flex flex-wrap gap-1.5">
                {vendor.api.sdkLanguages.map((l) => <span key={l} className="badge-gray">{l}</span>)}
              </div>
            </div>

            {/* Support */}
            <div className="card p-5">
              <h3 className="font-semibold text-navy-800 mb-3 flex items-center gap-2">
                <HeadphonesIcon className="h-4 w-4 text-brand-500" /> Support Channels
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {vendor.supportChannels.map((s) => <span key={s} className="badge-gray">{s}</span>)}
              </div>
            </div>

            {/* Ideal Size */}
            <div className="card p-5">
              <h3 className="font-semibold text-navy-800 mb-3 flex items-center gap-2">
                <Building className="h-4 w-4 text-brand-500" /> Best For
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {vendor.idealCompanySize.map((s) => <span key={s} className="badge-blue">{companySizeLabel(s)}</span>)}
              </div>
            </div>

            {/* Integrations */}
            <div className="card p-5">
              <h3 className="font-semibold text-navy-800 mb-3">Key Integrations</h3>
              <div className="flex flex-wrap gap-1.5">
                {vendor.integrations.map((i) => <span key={i} className="badge-gray">{i}</span>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
