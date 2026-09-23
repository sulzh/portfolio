export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
export default function robots(): MetadataRoute.Robots {
  const url = siteUrl();
  return url
    ? {
        rules: { userAgent: "*", allow: "/", disallow: "/api/" },
        sitemap: `${url}/sitemap.xml`,
      }
    : { rules: { userAgent: "*", disallow: "/" } };
}
