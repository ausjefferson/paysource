import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { VENDORS, getVendorBySlug } from "@/lib/data";
import ReviewForm from "./ReviewForm";

export async function generateStaticParams() {
  return VENDORS.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const vendor = getVendorBySlug(slug);
  if (!vendor) return {};
  return {
    title: `Write a Review for ${vendor.name}`,
    description: `Share your experience with ${vendor.name}. Help other fintech operators make informed decisions.`,
  };
}

export default async function ReviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const vendor = getVendorBySlug(slug);
  if (!vendor) notFound();

  return (
    <div className="bg-navy-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="card p-6 mb-6 flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl border border-navy-100 bg-white flex items-center justify-center overflow-hidden shrink-0">
            <Image src={vendor.logoUrl} alt={vendor.name} width={40} height={40} className="object-contain" />
          </div>
          <div>
            <p className="text-xs text-navy-400 mb-0.5">Writing a review for</p>
            <h1 className="text-xl font-bold text-navy-900">{vendor.name}</h1>
            <p className="text-xs text-navy-500">{vendor.categories.join(" · ")}</p>
          </div>
        </div>

        <div className="card p-6 mb-4">
          <div className="flex items-start gap-3 p-4 bg-brand-50 rounded-lg mb-6 border border-brand-100">
            <div className="h-5 w-5 rounded-full bg-brand-500 text-white text-xs flex items-center justify-center shrink-0 mt-0.5">✓</div>
            <div>
              <p className="text-sm font-semibold text-brand-800">Verification required</p>
              <p className="text-xs text-brand-700 mt-0.5">
                Your work email or LinkedIn will be verified before publishing. Reviews go through a moderation queue. Identity is kept partially private.
              </p>
            </div>
          </div>

          <ReviewForm vendorId={vendor.id} vendorName={vendor.name} vendorSlug={vendor.slug} />
        </div>

        <p className="text-center text-xs text-navy-400">
          By submitting you agree to our{" "}
          <Link href="/terms" className="underline hover:text-navy-700">Terms</Link> and{" "}
          <Link href="/privacy" className="underline hover:text-navy-700">Privacy Policy</Link>
        </p>
      </div>
    </div>
  );
}
