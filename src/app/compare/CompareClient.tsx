"use client";
import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, X, Check, Minus, Share2, ExternalLink } from "lucide-react";
import { Vendor } from "@/lib/data";
import { pricingLabel, companySizeLabel, cn } from "@/lib/utils";
import StarRating from "@/components/StarRating";

interface CompareClientProps {
  vendors: Vendor[];
}

type CompareRow = {
  label: string;
  key?: string;
  render?: (v: Vendor) => React.ReactNode;
};

const compareRows: CompareRow[] = [
  {
    label: "Overall Rating",
    render: (v) => (
      <div className="flex flex-col items-center gap-1">
        <span className="text-2xl font-bold text-navy-900">{v.avgRating.toFixed(1)}</span>
        <StarRating rating={v.avgRating} size="sm" className="justify-center" />
        <span className="text-xs text-navy-400">{v.reviewCount} reviews</span>
      </div>
    ),
  },
  {
    label: "Categories",
    render: (v) => (
      <div className="flex flex-wrap justify-center gap-1">
        {v.categories.map((c) => <span key={c} className="badge-blue text-xs">{c}</span>)}
      </div>
    ),
  },
  {
    label: "Pricing Model",
    render: (v) => <span className="text-sm font-medium text-navy-700">{pricingLabel(v.pricingModel)}</span>,
  },
  {
    label: "Uptime SLA",
    render: (v) => <span className="text-sm font-semibold text-emerald-600">{v.uptimeSla}</span>,
  },
  {
    label: "Best For",
    render: (v) => (
      <div className="flex flex-wrap justify-center gap-1">
        {v.idealCompanySize.map((s) => <span key={s} className="badge-gray text-xs">{companySizeLabel(s)}</span>)}
      </div>
    ),
  },
  {
    label: "Global Regions",
    render: (v) => (
      <div className="text-center">
        <span className="text-xl font-bold text-navy-900">{v.regions.length}</span>
        <p className="text-xs text-navy-400 mt-0.5">regions covered</p>
        <p className="text-xs text-navy-500 mt-1">{v.regions.slice(0, 2).join(", ")}{v.regions.length > 2 ? "..." : ""}</p>
      </div>
    ),
  },
  {
    label: "Currencies",
    render: (v) => (
      <div className="text-center">
        <p className="text-xs text-navy-600">{v.currencies.slice(0, 3).join(", ")}</p>
        {v.currencies.length > 3 && <p className="text-xs text-navy-400">+{v.currencies.length - 3} more</p>}
      </div>
    ),
  },
  {
    label: "Payment Methods",
    render: (v) => (
      <div className="flex flex-wrap justify-center gap-1">
        {v.paymentMethods.slice(0, 4).map((m) => <span key={m} className="badge-gray text-xs">{m}</span>)}
        {v.paymentMethods.length > 4 && <span className="text-xs text-navy-400">+{v.paymentMethods.length - 4}</span>}
      </div>
    ),
  },
  {
    label: "Certifications",
    render: (v) => (
      <div className="space-y-1">
        {v.certifications.map((c) => (
          <div key={c} className="flex items-center justify-center gap-1">
            <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
            <span className="text-xs text-navy-600">{c}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    label: "REST API",
    render: (v) => v.api.rest ? <Check className="h-5 w-5 text-emerald-500 mx-auto" /> : <Minus className="h-5 w-5 text-navy-300 mx-auto" />,
  },
  {
    label: "GraphQL",
    render: (v) => v.api.graphql ? <Check className="h-5 w-5 text-emerald-500 mx-auto" /> : <Minus className="h-5 w-5 text-navy-300 mx-auto" />,
  },
  {
    label: "Webhooks",
    render: (v) => v.api.webhooks ? <Check className="h-5 w-5 text-emerald-500 mx-auto" /> : <Minus className="h-5 w-5 text-navy-300 mx-auto" />,
  },
  {
    label: "SDK Languages",
    render: (v) => (
      <div className="text-center">
        <span className="text-lg font-bold text-navy-900">{v.api.sdkLanguages.length}</span>
        <p className="text-xs text-navy-400">languages</p>
      </div>
    ),
  },
  {
    label: "Support Channels",
    render: (v) => (
      <div className="flex flex-wrap justify-center gap-1">
        {v.supportChannels.map((s) => <span key={s} className="badge-gray text-xs">{s}</span>)}
      </div>
    ),
  },
];

export default function CompareClient({ vendors }: CompareClientProps) {
  const [selected, setSelected] = useState<string[]>(["stripe", "adyen"]);
  const [showPicker, setShowPicker] = useState<number | null>(null);
  const [shareMsg, setShareMsg] = useState(false);

  const selectedVendors = useMemo(() =>
    selected.map((slug) => vendors.find((v) => v.slug === slug)).filter(Boolean) as Vendor[],
    [selected, vendors]
  );

  const addVendor = (slot: number, slug: string) => {
    setSelected((prev) => {
      const next = [...prev];
      next[slot] = slug;
      return next;
    });
    setShowPicker(null);
  };

  const removeVendor = (slot: number) => {
    setSelected((prev) => prev.filter((_, i) => i !== slot));
  };

  const copyShareLink = () => {
    const url = `${window.location.origin}/compare?vendors=${selected.join(",")}`;
    navigator.clipboard.writeText(url);
    setShareMsg(true);
    setTimeout(() => setShareMsg(false), 2000);
  };

  const slots = [...selected, null, null].slice(0, 3);

  return (
    <div className="min-h-screen bg-navy-50">
      {/* Header */}
      <div className="bg-white border-b border-navy-200 py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-navy-900">Compare Vendors</h1>
              <p className="text-navy-500 text-sm mt-1">Select 2–3 vendors to compare side-by-side</p>
            </div>
            <button onClick={copyShareLink} className="btn-secondary text-sm">
              <Share2 className="h-4 w-4" />
              {shareMsg ? "Link copied!" : "Share comparison"}
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 overflow-x-auto">
        <table className="w-full border-collapse">
          {/* Vendor Headers */}
          <thead>
            <tr>
              <th className="w-48 py-4 pr-4 text-left align-bottom">
                <span className="text-xs font-semibold text-navy-400 uppercase tracking-wider">Feature</span>
              </th>
              {slots.map((slug, i) => {
                const vendor = slug ? vendors.find((v) => v.slug === slug) : null;
                return (
                  <th key={i} className="min-w-52 px-4 pb-4 align-bottom relative">
                    {vendor ? (
                      <div className="card p-4 relative">
                        <button
                          onClick={() => removeVendor(i)}
                          className="absolute top-2 right-2 h-6 w-6 rounded-full bg-navy-100 text-navy-500 hover:bg-navy-200 flex items-center justify-center"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                        <div className="h-10 w-10 rounded-xl border border-navy-100 bg-white flex items-center justify-center overflow-hidden mx-auto mb-2">
                          <Image src={vendor.logoUrl} alt={vendor.name} width={32} height={32} className="object-contain" />
                        </div>
                        <p className="font-bold text-navy-900 text-center text-sm">{vendor.name}</p>
                        <p className="text-xs text-navy-400 text-center mt-0.5">{vendor.hqCountry}</p>
                        <div className="flex justify-center mt-2">
                          <Link href={`/vendors/${vendor.slug}`} className="text-xs text-brand-600 flex items-center gap-1 hover:text-brand-700">
                            View profile <ExternalLink className="h-3 w-3" />
                          </Link>
                        </div>
                      </div>
                    ) : (
                      <div className="relative">
                        <button
                          onClick={() => setShowPicker(i)}
                          className="w-full card p-6 border-dashed flex flex-col items-center gap-2 text-navy-400 hover:border-brand-300 hover:text-brand-500 hover:bg-brand-50 transition-all"
                        >
                          <Plus className="h-8 w-8" />
                          <span className="text-sm font-medium">Add vendor</span>
                        </button>
                        {showPicker === i && (
                          <div className="absolute top-full left-0 right-0 mt-1 card shadow-xl z-20 py-2 max-h-64 overflow-y-auto">
                            {vendors
                              .filter((v) => !selected.includes(v.slug))
                              .map((v) => (
                                <button
                                  key={v.slug}
                                  onClick={() => addVendor(i, v.slug)}
                                  className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-navy-50 transition-colors"
                                >
                                  <div className="h-8 w-8 rounded-lg border border-navy-100 bg-white flex items-center justify-center overflow-hidden shrink-0">
                                    <Image src={v.logoUrl} alt={v.name} width={24} height={24} className="object-contain" />
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-navy-800">{v.name}</p>
                                    <p className="text-xs text-navy-400">{v.categories[0]}</p>
                                  </div>
                                </button>
                              ))}
                          </div>
                        )}
                      </div>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>

          {/* Comparison Rows */}
          <tbody>
            {compareRows.map((row, ri) => (
              <tr key={row.label} className={cn("border-t border-navy-100", ri % 2 === 0 ? "bg-white" : "bg-navy-50")}>
                <td className="py-4 pr-4 text-sm font-medium text-navy-600 align-middle">
                  {row.label}
                </td>
                {slots.map((slug, i) => {
                  const vendor = slug ? vendors.find((v) => v.slug === slug) : null;
                  return (
                    <td key={i} className="px-4 py-4 text-center align-middle">
                      {vendor ? row.render ? row.render(vendor) : null : (
                        <span className="text-navy-200">—</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
