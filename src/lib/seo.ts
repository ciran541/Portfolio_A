import type { Metadata } from "next";
import { SITE } from "@/constants/site";

interface PageSeo {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
}

/** Build consistent per-page metadata. Use in every page.tsx. */
export function buildMetadata({
  title,
  description = SITE.description,
  path = "/",
  image = "/images/og-default.png",
}: PageSeo = {}): Metadata {
  const fullTitle = title ? `${title} — ${SITE.name}` : SITE.title;
  const url = `${SITE.url}${path}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE.title,
      images: [{ url: image, width: 1200, height: 630 }],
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
