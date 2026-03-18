import type { Metadata } from "next";
import Link from "next/link";
import { VENDORS, REVIEWS } from "@/lib/data";
import AdminClient from "./AdminClient";

export const metadata: Metadata = {
  title: "Admin Dashboard — PaySource",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  const stats = {
    totalVendors: VENDORS.length,
    totalReviews: REVIEWS.length,
    pendingReviews: REVIEWS.filter((r) => r.status === "pending").length,
    approvedReviews: REVIEWS.filter((r) => r.status === "approved").length,
    avgRating: (VENDORS.reduce((a, b) => a + b.avgRating, 0) / VENDORS.length).toFixed(2),
    claimedVendors: VENDORS.filter((v) => v.featured).length,
  };

  return <AdminClient stats={stats} vendors={VENDORS} reviews={REVIEWS} />;
}
