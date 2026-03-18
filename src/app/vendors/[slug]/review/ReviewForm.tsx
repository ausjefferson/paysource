"use client";
import { useState } from "react";
import Link from "next/link";
import { Star, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReviewFormProps {
  vendorId: string;
  vendorName: string;
  vendorSlug: string;
}

const subRatings = [
  { key: "integrationRating", label: "Ease of Integration" },
  { key: "docsRating", label: "Documentation Quality" },
  { key: "uptimeRating", label: "Uptime & Reliability" },
  { key: "supportRating", label: "Support Quality" },
  { key: "pricingRating", label: "Pricing Transparency" },
  { key: "complianceRating", label: "Compliance Support" },
];

const companySizes = ["1-10 employees", "11-50 employees", "51-200 employees", "201-500 employees", "500-1000 employees", "1000+ employees"];
const roles = ["CTO / VP Engineering", "Head of Payments", "Engineering Lead", "Product Manager", "CFO / Finance Lead", "Founder / CEO", "Other"];
const regions = ["North America", "Europe", "Asia Pacific", "Latin America", "Middle East", "Africa", "Australia"];
const verticals = ["B2B SaaS", "E-commerce", "Marketplace", "Fintech", "Banking / Financial Services", "Gaming", "Travel", "Healthcare", "Other"];
const durations = ["< 3 months", "3-6 months", "6-12 months", "12-18 months", "18-24 months", "2+ years"];

function StarInput({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          className="p-0.5 transition-transform hover:scale-110"
        >
          <Star
            className={cn(
              "h-6 w-6 transition-colors",
              star <= (hovered || value) ? "text-amber-400 fill-amber-400" : "text-navy-200"
            )}
          />
        </button>
      ))}
      {value > 0 && (
        <span className="ml-1 text-xs font-medium text-navy-500">
          {["", "Poor", "Fair", "Good", "Very Good", "Excellent"][value]}
        </span>
      )}
    </div>
  );
}

export default function ReviewForm({ vendorId, vendorName, vendorSlug }: ReviewFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState(1);
  const [ratings, setRatings] = useState<Record<string, number>>({ overall: 0 });
  const [form, setForm] = useState({
    likedText: "",
    improvedText: "",
    useCaseText: "",
    companySize: "",
    role: "",
    region: "",
    vertical: "",
    usageDuration: "",
    email: "",
    linkedinUrl: "",
  });

  const setRating = (key: string, value: number) => setRatings((prev) => ({ ...prev, [key]: value }));
  const setField = (key: string, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-10">
        <div className="h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="h-8 w-8 text-emerald-500" />
        </div>
        <h2 className="text-xl font-bold text-navy-900 mb-2">Review Submitted!</h2>
        <p className="text-sm text-navy-600 max-w-xs mx-auto mb-6">
          Your review for <strong>{vendorName}</strong> is in the moderation queue. We&apos;ll verify and publish it within 24 hours.
        </p>
        <Link href={`/vendors/${vendorSlug}`} className="btn-primary">
          Back to {vendorName} Profile
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Step indicator */}
      <div className="flex items-center gap-3">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div className={cn(
              "h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors",
              step === s ? "bg-brand-600 text-white" : step > s ? "bg-emerald-500 text-white" : "bg-navy-100 text-navy-400"
            )}>
              {step > s ? "✓" : s}
            </div>
            <span className={cn("text-xs font-medium", step >= s ? "text-navy-700" : "text-navy-400")}>
              {s === 1 ? "Ratings" : s === 2 ? "Your Review" : "About You"}
            </span>
            {s < 3 && <div className="h-px w-8 bg-navy-200" />}
          </div>
        ))}
      </div>

      {/* Step 1: Ratings */}
      {step === 1 && (
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-3">Overall Rating *</label>
            <StarInput value={ratings.overall ?? 0} onChange={(v) => setRating("overall", v)} />
          </div>
          <div className="space-y-4">
            <p className="text-sm font-semibold text-navy-800">Detailed Ratings</p>
            {subRatings.map(({ key, label }) => (
              <div key={key} className="flex items-center justify-between gap-4">
                <label className="text-sm text-navy-600 w-40 shrink-0">{label}</label>
                <StarInput value={ratings[key] ?? 0} onChange={(v) => setRating(key, v)} />
              </div>
            ))}
          </div>
          <button
            type="button"
            disabled={!ratings.overall}
            onClick={() => setStep(2)}
            className="btn-primary w-full justify-center disabled:opacity-50"
          >
            Next: Write Your Review
          </button>
        </div>
      )}

      {/* Step 2: Text Review */}
      {step === 2 && (
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1.5">
              What do you like most about {vendorName}? *
            </label>
            <textarea
              rows={4}
              required
              minLength={50}
              value={form.likedText}
              onChange={(e) => setField("likedText", e.target.value)}
              placeholder="Describe the integration experience, specific features, performance, team, etc."
              className="w-full rounded-lg border border-navy-200 px-4 py-3 text-sm text-navy-800 placeholder:text-navy-300 outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none"
            />
            <p className="text-xs text-navy-400 mt-1">{form.likedText.length} / 50 min characters</p>
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1.5">
              What could be improved? *
            </label>
            <textarea
              rows={3}
              required
              minLength={30}
              value={form.improvedText}
              onChange={(e) => setField("improvedText", e.target.value)}
              placeholder="What limitations, frustrations, or areas for improvement did you experience?"
              className="w-full rounded-lg border border-navy-200 px-4 py-3 text-sm text-navy-800 placeholder:text-navy-300 outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1.5">
              What use case did you use this for? *
            </label>
            <textarea
              rows={2}
              required
              minLength={20}
              value={form.useCaseText}
              onChange={(e) => setField("useCaseText", e.target.value)}
              placeholder="e.g. B2B SaaS subscription billing, marketplace payouts, cross-border payments..."
              className="w-full rounded-lg border border-navy-200 px-4 py-3 text-sm text-navy-800 placeholder:text-navy-300 outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none"
            />
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => setStep(1)} className="btn-secondary flex-1 justify-center">Back</button>
            <button
              type="button"
              onClick={() => setStep(3)}
              disabled={!form.likedText || !form.improvedText || !form.useCaseText}
              className="btn-primary flex-1 justify-center disabled:opacity-50"
            >
              Next: About You
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Reviewer Metadata + Submit */}
      {step === 3 && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            {[
              { key: "role", label: "Your Role", options: roles },
              { key: "companySize", label: "Company Size", options: companySizes },
              { key: "vertical", label: "Industry Vertical", options: verticals },
              { key: "region", label: "Your Region", options: regions },
              { key: "usageDuration", label: "How long have you used it?", options: durations },
            ].map(({ key, label, options }) => (
              <div key={key} className={key === "usageDuration" ? "col-span-2" : ""}>
                <label className="block text-xs font-semibold text-navy-700 mb-1.5">{label} *</label>
                <select
                  required
                  value={form[key as keyof typeof form]}
                  onChange={(e) => setField(key, e.target.value)}
                  className="w-full rounded-lg border border-navy-200 px-3 py-2.5 text-sm text-navy-800 outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent bg-white"
                >
                  <option value="">Select...</option>
                  {options.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            ))}
          </div>

          <div className="border-t border-navy-100 pt-4">
            <p className="text-xs font-semibold text-navy-700 mb-3">Verification (required for publication)</p>
            <div>
              <label className="block text-xs text-navy-600 mb-1.5">Work email address *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setField("email", e.target.value)}
                placeholder="you@yourcompany.com"
                className="w-full rounded-lg border border-navy-200 px-3 py-2.5 text-sm text-navy-800 placeholder:text-navy-300 outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
              <p className="text-xs text-navy-400 mt-1">Domain must match a real company. Not shown publicly.</p>
            </div>
            <div className="mt-3">
              <label className="block text-xs text-navy-600 mb-1.5">LinkedIn URL <span className="text-navy-400">(optional — shows verified badge)</span></label>
              <input
                type="url"
                value={form.linkedinUrl}
                onChange={(e) => setField("linkedinUrl", e.target.value)}
                placeholder="https://linkedin.com/in/yourprofile"
                className="w-full rounded-lg border border-navy-200 px-3 py-2.5 text-sm text-navy-800 placeholder:text-navy-300 outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button type="button" onClick={() => setStep(2)} className="btn-secondary flex-1 justify-center">Back</button>
            <button type="submit" className="btn-primary flex-1 justify-center">Submit Review</button>
          </div>
        </div>
      )}
    </form>
  );
}
