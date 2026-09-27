export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { projects } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  const url = siteUrl();
  return url
    ? [
        { url, changeFrequency: "monthly", priority: 1 },
        ...projects
          .filter((project) => project.href)
          .map((project) => ({
            url: `${url}${project.href}`,
            changeFrequency: "monthly" as const,
            priority: 0.8,
          })),
      ]
    : [];
}
