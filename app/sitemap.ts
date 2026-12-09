import type { MetadataRoute } from "next";
import { navigation, quote } from "@/content/navigation";
import { products } from "@/content/products";
import { publishedProjects } from "@/content/projects";
import { services } from "@/content/services";
import { siteOrigin } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin();
  if (!origin) return [];
  const paths = [
    ...navigation.map(({ href }) => href),
    quote.href,
    ...services.map(({ slug }) => `/servicios/${slug}`),
    ...products.map(({ slug }) => `/productos/${slug}`),
    ...publishedProjects.map(({ slug }) => `/proyectos/${slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, origin).href }));
}
