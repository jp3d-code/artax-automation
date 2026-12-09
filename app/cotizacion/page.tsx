import { InquiryPage, inquiryPages } from "@/components/inquiry-page";
import { findInitialInterest, type InquirySearchParams } from "@/lib/inquiry-options";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Solicitar cotización", inquiryPages.quote.description, "/cotizacion", inquiryPages.quote.image);

export default async function QuotePage({ searchParams }: { searchParams: InquirySearchParams }) {
  return <InquiryPage mode="quote" initialInterest={await findInitialInterest(searchParams)} />;
}
