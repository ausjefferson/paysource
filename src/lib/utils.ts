import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

export function ratingLabel(rating: number): string {
  if (rating >= 4.5) return "Exceptional";
  if (rating >= 4.0) return "Very Good";
  if (rating >= 3.5) return "Good";
  if (rating >= 3.0) return "Average";
  return "Below Average";
}

export function pricingLabel(model: string): string {
  const labels: Record<string, string> = {
    "interchange++": "Interchange++",
    "flat-rate": "Flat Rate",
    "custom": "Custom / Enterprise",
    "freemium": "Freemium",
    "blended": "Blended",
  };
  return labels[model] ?? model;
}

export function companySizeLabel(size: string): string {
  const labels: Record<string, string> = {
    startup: "Startup",
    smb: "Small Business",
    "mid-market": "Mid-Market",
    enterprise: "Enterprise",
  };
  return labels[size] ?? size;
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "…";
}
