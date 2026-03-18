"use client";
import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { Vendor } from "@/lib/data";
import { pricingLabel, cn } from "@/lib/utils";
import VendorCard from "@/components/VendorCard";

interface BrowseClientProps {
  vendors: Vendor[];
  categories: { slug: string; label: string }[];
}

const REGIONS = ["North America", "Europe", "Asia Pacific", "Latin America", "Middle East", "Africa", "Australia"];
const PRICING_MODELS = [
  { value: "interchange++", label: "Interchange++" },
  { value: "flat-rate", label: "Flat Rate" },
  { value: "custom", label: "Custom / Enterprise" },
  { value: "freemium", label: "Freemium" },
];
const COMPANY_SIZES = [
  { value: "startup", label: "Startup" },
  { value: "smb", label: "Small Business" },
  { value: "mid-market", label: "Mid-Market" },
  { value: "enterprise", label: "Enterprise" },
];
const CERTIFICATIONS = ["PCI-DSS Level 1", "SOC 2 Type II", "ISO 27001", "GDPR", "ISO 22301"];
const SORT_OPTIONS = [
  { value: "top-rated", label: "Top Rated" },
  { value: "most-reviewed", label: "Most Reviewed" },
  { value: "alphabetical", label: "Alphabetical" },
];

type FilterState = {
  query: string;
  categories: string[];
  regions: string[];
  pricingModel: string;
  companySize: string;
  certifications: string[];
  minRating: number;
  sort: string;
};

export default function BrowseClient({ vendors, categories }: BrowseClientProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    query: "",
    categories: [],
    regions: [],
    pricingModel: "",
    companySize: "",
    certifications: [],
    minRating: 0,
    sort: "top-rated",
  });

  const toggleArr = (key: "categories" | "regions" | "certifications", val: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key].includes(val) ? prev[key].filter((v) => v !== val) : [...prev[key], val],
    }));
  };

  const clearFilters = () => setFilters((prev) => ({
    query: prev.query, categories: [], regions: [], pricingModel: "", companySize: "", certifications: [], minRating: 0, sort: "top-rated"
  }));

  const activeFilterCount = [
    filters.categories.length,
    filters.regions.length,
    filters.pricingModel ? 1 : 0,
    filters.companySize ? 1 : 0,
    filters.certifications.length,
    filters.minRating > 0 ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  const results = useMemo(() => {
    let res = vendors;
    if (filters.query) {
      const q = filters.query.toLowerCase();
      res = res.filter(
        (v) => v.name.toLowerCase().includes(q) || v.description.toLowerCase().includes(q) ||
          v.categories.some((c) => c.toLowerCase().includes(q))
      );
    }
    if (filters.categories.length) {
      res = res.filter((v) => filters.categories.some((c) => v.categories.includes(c)));
    }
    if (filters.regions.length) {
      res = res.filter((v) => filters.regions.some((r) => v.regions.includes(r)));
    }
    if (filters.pricingModel) {
      res = res.filter((v) => v.pricingModel === filters.pricingModel);
    }
    if (filters.companySize) {
      res = res.filter((v) => v.idealCompanySize.includes(filters.companySize as never));
    }
    if (filters.certifications.length) {
      res = res.filter((v) => filters.certifications.every((c) => v.certifications.includes(c)));
    }
    if (filters.minRating > 0) {
      res = res.filter((v) => v.avgRating >= filters.minRating);
    }
    if (filters.sort === "top-rated") res = [...res].sort((a, b) => b.avgRating - a.avgRating);
    else if (filters.sort === "most-reviewed") res = [...res].sort((a, b) => b.reviewCount - a.reviewCount);
    else if (filters.sort === "alphabetical") res = [...res].sort((a, b) => a.name.localeCompare(b.name));
    return res;
  }, [vendors, filters]);

  return (
    <div className="min-h-screen bg-navy-50">
      {/* Search Header */}
      <div className="bg-white border-b border-navy-200 py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-2xl font-bold text-navy-900 mb-4">Browse Payments Vendors</h1>
          <div className="flex gap-3">
            <div className="flex-1 flex items-center gap-2 bg-white rounded-xl border border-navy-200 px-4 shadow-sm">
              <Search className="h-4 w-4 text-navy-400 shrink-0" />
              <input
                type="text"
                placeholder="Search by name, category, payment method..."
                value={filters.query}
                onChange={(e) => setFilters((prev) => ({ ...prev, query: e.target.value }))}
                className="flex-1 py-3 text-sm text-navy-800 placeholder:text-navy-400 outline-none bg-transparent"
              />
              {filters.query && (
                <button onClick={() => setFilters((p) => ({ ...p, query: "" }))}>
                  <X className="h-4 w-4 text-navy-400 hover:text-navy-700" />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                "flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all",
                showFilters || activeFilterCount > 0
                  ? "bg-brand-50 border-brand-200 text-brand-700"
                  : "bg-white border-navy-200 text-navy-600 hover:bg-navy-50"
              )}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className="ml-1 h-5 w-5 rounded-full bg-brand-600 text-white text-xs flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
            <select
              value={filters.sort}
              onChange={(e) => setFilters((p) => ({ ...p, sort: e.target.value }))}
              className="px-4 py-3 rounded-xl border border-navy-200 bg-white text-sm text-navy-700 outline-none hover:border-navy-300"
            >
              {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-6">
          {/* Filter Panel */}
          {showFilters && (
            <aside className="w-64 shrink-0">
              <div className="card p-5 space-y-6 sticky top-24">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-navy-800">Filters</h3>
                  {activeFilterCount > 0 && (
                    <button onClick={clearFilters} className="text-xs text-brand-600 hover:text-brand-700 font-medium">
                      Clear all
                    </button>
                  )}
                </div>

                {/* Category */}
                <FilterSection title="Category">
                  {categories.map((cat) => (
                    <FilterCheckbox
                      key={cat.slug}
                      label={cat.label}
                      checked={filters.categories.includes(cat.label)}
                      onChange={() => toggleArr("categories", cat.label)}
                    />
                  ))}
                </FilterSection>

                {/* Regions */}
                <FilterSection title="Region">
                  {REGIONS.map((r) => (
                    <FilterCheckbox
                      key={r}
                      label={r}
                      checked={filters.regions.includes(r)}
                      onChange={() => toggleArr("regions", r)}
                    />
                  ))}
                </FilterSection>

                {/* Pricing */}
                <FilterSection title="Pricing Model">
                  {PRICING_MODELS.map((p) => (
                    <label key={p.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="pricing"
                        value={p.value}
                        checked={filters.pricingModel === p.value}
                        onChange={() => setFilters((prev) => ({
                          ...prev, pricingModel: prev.pricingModel === p.value ? "" : p.value
                        }))}
                        className="accent-brand-600"
                      />
                      <span className="text-sm text-navy-600">{p.label}</span>
                    </label>
                  ))}
                </FilterSection>

                {/* Company Size */}
                <FilterSection title="Best For">
                  {COMPANY_SIZES.map((s) => (
                    <label key={s.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="companySize"
                        value={s.value}
                        checked={filters.companySize === s.value}
                        onChange={() => setFilters((prev) => ({
                          ...prev, companySize: prev.companySize === s.value ? "" : s.value
                        }))}
                        className="accent-brand-600"
                      />
                      <span className="text-sm text-navy-600">{s.label}</span>
                    </label>
                  ))}
                </FilterSection>

                {/* Certifications */}
                <FilterSection title="Certifications">
                  {CERTIFICATIONS.map((c) => (
                    <FilterCheckbox
                      key={c}
                      label={c}
                      checked={filters.certifications.includes(c)}
                      onChange={() => toggleArr("certifications", c)}
                    />
                  ))}
                </FilterSection>

                {/* Min Rating */}
                <FilterSection title="Minimum Rating">
                  {[4.5, 4.0, 3.5, 3.0].map((r) => (
                    <label key={r} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="minRating"
                        checked={filters.minRating === r}
                        onChange={() => setFilters((prev) => ({ ...prev, minRating: prev.minRating === r ? 0 : r }))}
                        className="accent-brand-600"
                      />
                      <span className="text-sm text-navy-600">{r}+ stars</span>
                    </label>
                  ))}
                </FilterSection>
              </div>
            </aside>
          )}

          {/* Results */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-5">
              <p className="text-sm text-navy-600">
                <span className="font-semibold text-navy-900">{results.length}</span> vendors found
              </p>
            </div>

            {results.length > 0 ? (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                {results.map((vendor) => (
                  <VendorCard key={vendor.id} vendor={vendor} />
                ))}
              </div>
            ) : (
              <div className="card p-16 text-center">
                <Search className="h-10 w-10 text-navy-200 mx-auto mb-3" />
                <p className="text-navy-700 font-medium">No vendors match your filters</p>
                <p className="text-navy-400 text-sm mt-1">Try adjusting your search or clearing filters</p>
                <button onClick={clearFilters} className="btn-secondary mt-4 inline-flex">
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-xs font-semibold text-navy-500 uppercase tracking-wider mb-2"
      >
        {title}
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open ? "" : "-rotate-90")} />
      </button>
      {open && <div className="space-y-2">{children}</div>}
    </div>
  );
}

function FilterCheckbox({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input type="checkbox" checked={checked} onChange={onChange} className="accent-brand-600 rounded" />
      <span className="text-sm text-navy-600">{label}</span>
    </label>
  );
}
