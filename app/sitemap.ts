import type { MetadataRoute } from "next";
import { publishedLessons } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/collection`, changeFrequency: "monthly", priority: 0.5 },
    ...publishedLessons().map((l) => ({
      url: `${SITE_URL}/lessons/${l.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
