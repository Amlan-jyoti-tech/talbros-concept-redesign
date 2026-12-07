import { Suspense } from "react";
import { createPageMetadata } from "@/app/metadata";
import ContactExperience from "@/components/ContactExperience";

export const metadata = createPageMetadata(
  "Contact & RFQ",
  "Contact Talbros Automotive Components Ltd. for business enquiries, supplier queries, or a concept-demo RFQ using the request details and listed office contacts.",
  "/contact",
);

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="border-b border-slate-200 pb-8">
        <span className="text-xs font-mono uppercase tracking-wider text-[#9A3412] font-semibold">
          Business Queries & Supplier Enquiries
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1A1D20] mt-1">
          Contact Talbros
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl mt-2">
          Use this concept-demo form to outline a business or supplier enquiry.
        </p>
      </div>
      <Suspense
        fallback={<p className="text-sm text-slate-600">Loading contact form...</p>}
      >
        <ContactExperience />
      </Suspense>
    </div>
  );
}
