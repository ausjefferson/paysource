import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Shield, Globe } from "lucide-react";
import { Vendor } from "@/lib/data";
import { pricingLabel, companySizeLabel } from "@/lib/utils";
import StarRating from "./StarRating";

interface VendorCardProps {
  vendor: Vendor;
  compact?: boolean;
}

const pricingColors: Record<string, string> = {
  "interchange++": "badge-green",
  "flat-rate": "badge-blue",
  "custom": "badge-amber",
  "freemium": "badge-green",
  "blended": "badge-gray",
};

export default function VendorCard({ vendor, compact = false }: VendorCardProps) {
  if (compact) {
    return (
      <Link
        href={`/vendors/${vendor.slug}`}
        className="card flex items-center gap-4 p-4 hover:border-brand-200 hover:shadow-md transition-all group"
      >
        <div className="h-10 w-10 rounded-lg border border-navy-100 bg-white flex items-center justify-center overflow-hidden shrink-0">
          <Image
            src={vendor.logoUrl}
            alt={vendor.name}
            width={32}
            height={32}
            className="object-contain"
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-navy-900 text-sm truncate">{vendor.name}</p>
          <p className="text-xs text-navy-500 truncate">{vendor.categories[0]}</p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <StarRating rating={vendor.avgRating} size="sm" />
          <span className="text-xs font-semibold text-navy-700">{vendor.avgRating.toFixed(1)}</span>
        </div>
      </Link>
    );
  }

  return (
    <div className="card p-6 flex flex-col gap-4 hover:border-brand-200 hover:shadow-md transition-all">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="h-12 w-12 rounded-xl border border-navy-100 bg-white flex items-center justify-center overflow-hidden shrink-0 p-1">
          <Image
            src={vendor.logoUrl}
            alt={vendor.name}
            width={40}
            height={40}
            className="object-contain"
            onError={(e) => {
              const el = e.target as HTMLImageElement;
              el.style.display = "none";
              el.parentElement!.innerHTML = `<span class="text-base font-bold text-brand-600">${vendor.name[0]}</span>`;
            }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-bold text-navy-900 text-base">{vendor.name}</h3>
            {vendor.featured && (
              <span className="badge badge-blue text-xs">Featured</span>
            )}
          </div>
          <p className="text-xs text-navy-500 mt-0.5">{vendor.hqCountry} · Est. {vendor.foundedYear}</p>
        </div>
        <div className="text-right shrink-0">
          <div className="flex items-center justify-end gap-1">
            <StarRating rating={vendor.avgRating} size="sm" />
          </div>
          <p className="text-sm font-bold text-navy-900 mt-0.5">{vendor.avgRating.toFixed(1)}</p>
          <p className="text-xs text-navy-400">{vendor.reviewCount} reviews</p>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-navy-600 leading-relaxed line-clamp-2">{vendor.description}</p>

      {/* Categories */}
      <div className="flex flex-wrap gap-1.5">
        {vendor.categories.map((cat) => (
          <span key={cat} className="badge-blue">{cat}</span>
        ))}
      </div>

      {/* Key Attributes */}
      <div className="grid grid-cols-2 gap-3 pt-1">
        <div className="flex items-start gap-2 text-xs text-navy-600">
          <Globe className="h-3.5 w-3.5 text-navy-400 mt-0.5 shrink-0" />
          <span>{vendor.regions.slice(0, 2).join(", ")}{vendor.regions.length > 2 ? ` +${vendor.regions.length - 2}` : ""}</span>
        </div>
        <div className="flex items-start gap-2 text-xs text-navy-600">
          <Shield className="h-3.5 w-3.5 text-navy-400 mt-0.5 shrink-0" />
          <span>{vendor.certifications[0]}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-1 border-t border-navy-100">
        <div className="flex items-center gap-2">
          <span className={pricingColors[vendor.pricingModel] ?? "badge-gray"}>
            {pricingLabel(vendor.pricingModel)}
          </span>
          <span className="text-xs text-navy-400">
            {vendor.idealCompanySize.map(companySizeLabel).join(", ")}
          </span>
        </div>
        <Link
          href={`/vendors/${vendor.slug}`}
          className="flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700"
        >
          View Profile <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
