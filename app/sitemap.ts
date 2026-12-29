import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/links";
import { getSiteData } from "@/lib/site-data";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await getSiteData();
  return [{ url: siteUrl(data.url), changeFrequency: "monthly", priority: 1 }];
}
