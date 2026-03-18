import { MetadataRoute } from "next";
import { VENDORS, CATEGORIES } from "@/lib/data";

const BASE_URL = "https://paysource.io";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${BASE_URL}/browse`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/compare`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/login`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.3 },
    { url: `${BASE_URL}/signup`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.4 },
  ];

  const categoryPages: MetadataRoute.Sitemap = CATEGORIES.map((cat) => ({
    url: `${BASE_URL}/categories/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const vendorPages: MetadataRoute.Sitemap = VENDORS.map((vendor) => ({
    url: `${BASE_URL}/vendors/${vendor.slug}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: 0.9,
  }));

  const comparePages: MetadataRoute.Sitemap = VENDORS.flatMap((v1, i) =>
    VENDORS.slice(i + 1, i + 4).map((v2) => ({
      url: `${BASE_URL}/compare?vendors=${v1.slug},${v2.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }))
  );

  return [...staticPages, ...categoryPages, ...vendorPages, ...comparePages];
}
