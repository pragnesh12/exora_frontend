import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/links";
import { getSiteData } from "@/lib/site-data";

export const revalidate = 60;

export default async function robots(): Promise<MetadataRoute.Robots> {
  const data = await getSiteData();
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/role/", "/api/"] },
    sitemap: `${siteUrl(data.url)}/sitemap.xml`,
  };
}
