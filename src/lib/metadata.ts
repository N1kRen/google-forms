import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { locales, localizedPath, type Locale } from "@/i18n/config";

export function pageMetadata(locale: Locale, path = "", title?: string, description?: string): Metadata {
  const content = siteContent[locale];
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const pathname = localizedPath(locale, path);

  return {
    title: title || content.meta.title,
    description: description || content.meta.description,
    alternates: {
      canonical: `${siteUrl}${pathname}`,
      languages: Object.fromEntries(locales.map((item) => [item, `${siteUrl}${localizedPath(item, path)}`])),
    },
    openGraph: {
      title: title || content.meta.title,
      description: description || content.meta.description,
      url: `${siteUrl}${pathname}`,
      locale,
      type: "website",
    },
  };
}
