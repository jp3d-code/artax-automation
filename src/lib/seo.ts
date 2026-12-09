import type { Metadata } from "next";
import { company } from "@/content/company";

export function siteOrigin() {
  const value = process.env.SITE_URL?.trim();
  if (!value) return undefined;

  try {
    const url = new URL(value);
    if (["https:", "http:"].includes(url.protocol) && !url.username && !url.password) {
      return new URL(url.origin);
    }
  } catch {
    return undefined;
  }
}

export function pageMetadata(title: string, description: string, path: string, image?: string): Metadata {
  const base = siteOrigin();
  const url = base ? new URL(path, base) : undefined;
  const socialTitle = path === "/" ? title : `${title} | ${company.name}`;
  const socialImage = base
    ? { url: new URL(image ?? "/images/social.jpg", base), alt: "Automatización industrial · Artax Automation" }
    : undefined;

  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      title: socialTitle,
      description,
      type: "website",
      siteName: company.name,
      locale: "es",
      url,
      images: socialImage ? [socialImage] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: socialImage ? [socialImage] : undefined,
    },
  };
}
