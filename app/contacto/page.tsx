import { InquiryPage, inquiryPages } from "@/components/inquiry-page";
import { findInitialInterest, type InquirySearchParams } from "@/lib/inquiry-options";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Contacto", inquiryPages.contact.description, "/contacto", inquiryPages.contact.image);

export default async function ContactPage({ searchParams }: { searchParams: InquirySearchParams }) {
  return <InquiryPage mode="contact" initialInterest={await findInitialInterest(searchParams)} />;
}
