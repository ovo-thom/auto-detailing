import type { Metadata } from "next";
import { siteInfo } from "@/lib/site";

export const shareImage = {
  url: "/images/og-image.png",
  width: 1200,
  height: 630,
  alt: "Flow Detailing, nettoyage intérieur de voiture à Saint-Nicolas, près de Liège",
};

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} | ${siteInfo.name}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "fr_BE",
      siteName: siteInfo.name,
      title: fullTitle,
      description,
      url: path,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareImage.url],
    },
  };
}
