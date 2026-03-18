import type { Metadata } from "next";
import { VENDORS, CATEGORIES } from "@/lib/data";
import BrowseClient from "./BrowseClient";

export const metadata: Metadata = {
  title: "Browse Payments Vendors — Filters & Search",
  description: "Search and filter 100+ payments infrastructure vendors by category, region, compliance, pricing model, and more. Verified reviews from fintech operators.",
};

export default function BrowsePage({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  return <BrowseClient vendors={VENDORS} categories={CATEGORIES} />;
}
