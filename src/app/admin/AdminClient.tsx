"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  LayoutDashboard, ClipboardList, Building2, Users, Star,
  CheckCircle2, XCircle, Clock, TrendingUp, Eye
} from "lucide-react";
import { Vendor, Review } from "@/lib/data";
import { cn } from "@/lib/utils";
import StarRating from "@/components/StarRating";

interface AdminClientProps {
  stats: {
    totalVendors: number;
    totalReviews: number;
    pendingReviews: number;
    approvedReviews: number;
    avgRating: string;
    claimedVendors: number;
  };
  vendors: Vendor[];
  reviews: Review[];
}

type Tab = "overview" | "reviews" | "vendors";

export default function AdminClient({ stats, vendors, reviews }: AdminClientProps) {
  const [tab, setTab] = useState<Tab>("overview");
  const [reviewStatuses, setReviewStatuses] = useState<Record<string, string>>(
    Object.fromEntries(reviews.map((r) => [r.id, r.status]))
  );

  const setStatus = (id: string, status: string) => {
    setReviewStatuses((prev) => ({ ...prev, [id]: status }));
  };

  const statCards = [
    { label: "Total Vendors", value: stats.totalVendors, icon: Building2, color: "text-brand-600 bg-brand-50" },
    { label: "Total Reviews", value: stats.totalReviews, icon: Star, color: "text-amber-600 bg-amber-50" },
    { label: "Pending Review", value: stats.pendingReviews, icon: Clock, color: "text-orange-600 bg-orange-50" },
    { label: "Approved", value: stats.approvedReviews, icon: CheckCircle2, color: "text-emerald-600 bg-emerald-50" },
    { label: "Avg Rating", value: stats.avgRating, icon: TrendingUp, color: "text-purple-600 bg-purple-50" },
    { label: "Featured", value: stats.claimedVendors, icon: Users, color: "text-sky-600 bg-sky-50" },
  ];

  const tabs: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "reviews", label: "Review Queue", icon: ClipboardList },
    { id: "vendors", label: "Vendors", icon: Building2 },
  ];

  return (
    <div className="min-h-screen bg-navy-50">
      {/* Admin Header */}
      <div className="bg-navy-900 text-white px-4 sm:px-6 lg:px-8 py-4">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-7 w-7 rounded-lg bg-brand-500 flex items-center justify-center text-white text-xs font-bold">A</div>
            <span className="font-semibold">PaySource Admin</span>
          </div>
          <Link href="/" className="text-xs text-navy-400 hover:text-white transition-colors">← Back to site</Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-1 mb-8 bg-white rounded-xl p-1 shadow-sm border border-navy-200 w-fit">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                tab === id ? "bg-brand-600 text-white shadow" : "text-navy-600 hover:bg-navy-50"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {tab === "overview" && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {statCards.map(({ label, value, icon: Icon, color }) => (
                <div key={label} className="card p-4 text-center">
                  <div className={cn("h-10 w-10 rounded-xl mx-auto mb-2 flex items-center justify-center", color)}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-2xl font-bold text-navy-900">{value}</p>
                  <p className="text-xs text-navy-500 mt-0.5">{label}</p>
                </div>
              ))}
            </div>

            {/* Top Vendors by Rating */}
            <div className="card p-6">
              <h2 className="font-semibold text-navy-800 mb-4">Vendor Performance</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-navy-100">
                      <th className="text-left py-2 text-xs text-navy-400 font-medium">Vendor</th>
                      <th className="text-left py-2 text-xs text-navy-400 font-medium">Category</th>
                      <th className="text-center py-2 text-xs text-navy-400 font-medium">Rating</th>
                      <th className="text-center py-2 text-xs text-navy-400 font-medium">Reviews</th>
                      <th className="text-right py-2 text-xs text-navy-400 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy-50">
                    {vendors.slice(0, 8).map((v) => (
                      <tr key={v.id} className="hover:bg-navy-50">
                        <td className="py-3">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-lg border border-navy-100 bg-white flex items-center justify-center overflow-hidden shrink-0">
                              <Image src={v.logoUrl} alt={v.name} width={24} height={24} className="object-contain" />
                            </div>
                            <span className="font-medium text-navy-800">{v.name}</span>
                          </div>
                        </td>
                        <td className="py-3 text-navy-500">{v.categories[0]}</td>
                        <td className="py-3 text-center">
                          <div className="flex items-center justify-center gap-1">
                            <StarRating rating={v.avgRating} size="sm" />
                            <span className="text-xs font-semibold text-navy-700">{v.avgRating.toFixed(1)}</span>
                          </div>
                        </td>
                        <td className="py-3 text-center text-navy-600">{v.reviewCount}</td>
                        <td className="py-3 text-right">
                          <Link href={`/vendors/${v.slug}`} className="text-xs text-brand-600 hover:text-brand-700 flex items-center justify-end gap-1">
                            <Eye className="h-3.5 w-3.5" />View
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Review Queue Tab */}
        {tab === "reviews" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-navy-900">Review Moderation Queue</h2>
                <p className="text-sm text-navy-500 mt-0.5">{reviews.length} total reviews</p>
              </div>
              <div className="flex gap-2">
                {["pending", "approved", "rejected"].map((s) => (
                  <span key={s} className={cn("badge", {
                    "badge-amber": s === "pending",
                    "badge-green": s === "approved",
                    "bg-red-50 text-red-700 ring-1 ring-inset ring-red-200": s === "rejected",
                  })}>
                    {reviews.filter((r) => reviewStatuses[r.id] === s).length} {s}
                  </span>
                ))}
              </div>
            </div>

            {reviews.map((review) => {
              const status = reviewStatuses[review.id];
              return (
                <div key={review.id} className="card p-5">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Link href={`/vendors/${vendors.find(v=>v.id===review.vendorId)?.slug}`} className="font-semibold text-brand-600 hover:text-brand-700 text-sm">
                          {review.vendorName}
                        </Link>
                        <StarRating rating={review.overallRating} size="sm" showNumber />
                        <span className={cn("badge", {
                          "badge-amber": status === "pending",
                          "badge-green": status === "approved",
                          "bg-red-50 text-red-700 ring-1 ring-inset ring-red-200": status === "rejected",
                        })}>
                          {status}
                        </span>
                        {review.verified && (
                          <span className="flex items-center gap-1 text-xs text-emerald-600 font-medium">
                            <CheckCircle2 className="h-3.5 w-3.5" /> Verified
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-navy-500 mt-1">
                        {review.reviewerRole} · {review.reviewerCompanySize} · {review.reviewerVertical} · {review.createdAt}
                      </p>
                    </div>
                    {status === "pending" && (
                      <div className="flex gap-2 shrink-0">
                        <button
                          onClick={() => setStatus(review.id, "approved")}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-medium hover:bg-emerald-100 transition-colors"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                        </button>
                        <button
                          onClick={() => setStatus(review.id, "rejected")}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 text-red-700 text-xs font-medium hover:bg-red-100 transition-colors"
                        >
                          <XCircle className="h-3.5 w-3.5" /> Reject
                        </button>
                      </div>
                    )}
                    {status !== "pending" && (
                      <button
                        onClick={() => setStatus(review.id, "pending")}
                        className="text-xs text-navy-400 hover:text-navy-700 shrink-0"
                      >
                        Reset to pending
                      </button>
                    )}
                  </div>
                  <div className="space-y-2 text-sm text-navy-700">
                    <p><span className="font-medium text-emerald-600">Liked: </span>{review.likedText.slice(0, 150)}…</p>
                    <p><span className="font-medium text-amber-600">Improved: </span>{review.improvedText.slice(0, 100)}…</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Vendors Tab */}
        {tab === "vendors" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-navy-900">All Vendors</h2>
                <p className="text-sm text-navy-500">{vendors.length} vendors in database</p>
              </div>
              <button className="btn-primary text-sm">+ Add Vendor</button>
            </div>

            <div className="card overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-navy-100 bg-navy-50">
                    <th className="text-left px-5 py-3 text-xs text-navy-500 font-semibold">Vendor</th>
                    <th className="text-left px-5 py-3 text-xs text-navy-500 font-semibold">Category</th>
                    <th className="text-left px-5 py-3 text-xs text-navy-500 font-semibold">Pricing</th>
                    <th className="text-center px-5 py-3 text-xs text-navy-500 font-semibold">Rating</th>
                    <th className="text-center px-5 py-3 text-xs text-navy-500 font-semibold">Reviews</th>
                    <th className="text-center px-5 py-3 text-xs text-navy-500 font-semibold">Featured</th>
                    <th className="text-right px-5 py-3 text-xs text-navy-500 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-50">
                  {vendors.map((v) => (
                    <tr key={v.id} className="hover:bg-navy-50 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-lg border border-navy-100 bg-white flex items-center justify-center overflow-hidden shrink-0">
                            <Image src={v.logoUrl} alt={v.name} width={24} height={24} className="object-contain" />
                          </div>
                          <div>
                            <p className="font-medium text-navy-800">{v.name}</p>
                            <p className="text-xs text-navy-400">{v.hqCountry}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-navy-600">{v.categories[0]}</td>
                      <td className="px-5 py-3 text-navy-600 text-xs">{v.pricingModel}</td>
                      <td className="px-5 py-3 text-center">
                        <span className="font-semibold text-navy-800">{v.avgRating.toFixed(1)}</span>
                      </td>
                      <td className="px-5 py-3 text-center text-navy-600">{v.reviewCount}</td>
                      <td className="px-5 py-3 text-center">
                        {v.featured ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 mx-auto" />
                        ) : (
                          <XCircle className="h-4 w-4 text-navy-200 mx-auto" />
                        )}
                      </td>
                      <td className="px-5 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link href={`/vendors/${v.slug}`} className="text-xs text-brand-600 hover:text-brand-700">View</Link>
                          <button className="text-xs text-navy-400 hover:text-navy-700">Edit</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
