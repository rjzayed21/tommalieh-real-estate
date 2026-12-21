import type { Metadata } from "next";
import { FIRM, SITE_URL } from "./constants";

type BuildMetadataArgs = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
  /** Firm name to show in the title and as site name. Defaults to FIRM.name. */
  brand?: string;
};

export function buildMetadata({
  title,
  description,
  path,
  image = "/images/og-default.jpg",
  noIndex = false,
  brand,
}: BuildMetadataArgs): Metadata {
  const url = `${SITE_URL}${path}`;
  const siteName = brand ?? FIRM.name;
  const fullTitle = title.includes(siteName)
    ? title
    : `${title} | ${siteName}`;

  return {
    // With a custom brand, skip the layout's "%s | FIRM.name" template so the
    // page title names the firm once, with the brand given.
    title: brand ? { absolute: fullTitle } : fullTitle,
    description,
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName,
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
