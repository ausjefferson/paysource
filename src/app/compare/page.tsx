import type { Metadata } from "next";
import { VENDORS } from "@/lib/data";
import CompareClient from "./CompareClient";

export const metadata: Metadata = {
  title: "Compare Payments Vendors Side-by-Side",
  description: "Compare 2–3 payments infrastructure vendors side by side. See differences in pricing, compliance, payment methods, integrations, and review scores.",
};

export default function ComparePage() {
  return <CompareClient vendors={VENDORS} />;
}
