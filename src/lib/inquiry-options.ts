import { products } from "@/content/products";
import { services } from "@/content/services";
import type { InquiryOption } from "./inquiry";

export const interestGroups = [
  {
    label: "Servicios",
    options: services.map(({ slug, title }) => ({ value: `servicio:${slug}`, label: title })),
  },
  {
    label: "Productos y soluciones",
    options: products.map(({ slug, title }) => ({ value: `producto:${slug}`, label: title })),
  },
];

export const interests: InquiryOption[] = interestGroups.flatMap((group) => group.options);

export type InquirySearchParams = Promise<Record<string, string | string[] | undefined>>;

export async function findInitialInterest(params: InquirySearchParams) {
  const { servicio, producto } = await params;

  return interests.find(({ value }) => (
    (typeof servicio === "string" && value === `servicio:${servicio}`) ||
    (typeof producto === "string" && value === `producto:${producto}`)
  ));
}
