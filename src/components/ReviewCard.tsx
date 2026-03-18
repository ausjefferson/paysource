import { Review } from "@/lib/data";
import StarRating from "./StarRating";
import { BadgeCheck, Building2 } from "lucide-react";

interface ReviewCardProps {
  review: Review;
  showVendor?: boolean;
}

const subRatings = [
  { key: "integrationRating", label: "Integration" },
  { key: "docsRating", label: "Documentation" },
  { key: "uptimeRating", label: "Reliability" },
  { key: "supportRating", label: "Support" },
  { key: "pricingRating", label: "Pricing" },
  { key: "complianceRating", label: "Compliance" },
] as const;

export default function ReviewCard({ review, showVendor = false }: ReviewCardProps) {
  return (
    <div className="card p-6 space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <StarRating rating={review.overallRating} size="md" showNumber />
            {review.verified && (
              <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
                <BadgeCheck className="h-3.5 w-3.5" />
                Verified
              </span>
            )}
          </div>
          <div className="mt-2 flex items-center gap-2 flex-wrap">
            <span className="flex items-center gap-1.5 text-sm font-semibold text-navy-800">
              <Building2 className="h-4 w-4 text-navy-400" />
              {review.reviewerRole}
            </span>
            <span className="text-xs text-navy-400">·</span>
            <span className="text-xs text-navy-500">{review.reviewerCompanySize}</span>
            <span className="text-xs text-navy-400">·</span>
            <span className="text-xs text-navy-500">{review.reviewerVertical}</span>
          </div>
        </div>
        <div className="text-right shrink-0">
          <p className="text-xs text-navy-400">{review.usageDuration}</p>
          <p className="text-xs text-navy-400 mt-0.5">{review.reviewerRegion}</p>
          <p className="text-xs text-navy-300 mt-0.5">{review.createdAt}</p>
        </div>
      </div>

      {/* Sub-ratings */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {subRatings.map(({ key, label }) => (
          <div key={key} className="flex items-center justify-between gap-2 text-xs">
            <span className="text-navy-500 truncate">{label}</span>
            <StarRating rating={review[key]} size="sm" />
          </div>
        ))}
      </div>

      {/* Text Fields */}
      <div className="space-y-3 pt-1">
        <div>
          <p className="text-xs font-semibold text-emerald-600 mb-1">What do you like most?</p>
          <p className="text-sm text-navy-700 leading-relaxed">{review.likedText}</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-amber-600 mb-1">What could be improved?</p>
          <p className="text-sm text-navy-700 leading-relaxed">{review.improvedText}</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-brand-600 mb-1">Use case</p>
          <p className="text-sm text-navy-600 italic">{review.useCaseText}</p>
        </div>
      </div>

      {/* Vendor Response */}
      {review.vendorResponse && (
        <div className="bg-navy-50 rounded-lg p-4 border-l-4 border-brand-400">
          <p className="text-xs font-semibold text-brand-700 mb-1">Vendor Response</p>
          <p className="text-sm text-navy-700">{review.vendorResponse}</p>
        </div>
      )}
    </div>
  );
}
