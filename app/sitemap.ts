import type { MetadataRoute } from "next";
import articles from "@/data/articles.json";

const base = "https://balisecretjungle.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    ...articles.map((a) => ({
      url: `${base}/journal/${a.slug}`,
      lastModified: new Date(`${a.date} 00:00 UTC`),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
