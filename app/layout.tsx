import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { inter, lora } from "@/lib/fonts";
import { introScript } from "@/lib/intro-script";
import { siteUrl } from "@/lib/links";
import { getSiteData } from "@/lib/site-data";
import "./globals.css";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const data = await getSiteData();
  const baseUrl = siteUrl(data.url);
  const ogImages = data.ogImageUrl
    ? [{ url: data.ogImageUrl, alt: data.seo.ogAlt }]
    : undefined;

  return {
    metadataBase: new URL(baseUrl),
    title: data.seo.title,
    description: data.seo.description,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: data.name,
      title: data.seo.title,
      description: data.seo.description,
      url: "/",
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: data.seo.title,
      description: data.seo.description,
      ...(data.ogImageUrl ? { images: [data.ogImageUrl] } : {}),
    },
  };
}

export const viewport: Viewport = { themeColor: "#111A33" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The intro script adds a class before React starts, hence the suppression.
    <html lang="en-IN" className={`${lora.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <noscript>
          <style>{`[data-reveal]{transform:none!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
