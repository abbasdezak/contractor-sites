import type { Metadata } from "next";
import { site } from "./site";

/** Build consistent, absolute metadata for a public page. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = new URL(path, `${site.url.replace(/\/$/, "")}/`).toString();
  const image = new URL("/images/og-cover.jpg", site.url).toString();

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      type: "website",
      url,
      images: [{ url: image, width: 1200, height: 630, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
