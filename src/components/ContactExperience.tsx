"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, ExternalLink, MapPin, Phone } from "lucide-react";
import { SEGMENTS } from "@/data/talbrosData";
import { validateForm } from "@/components/validateForm";

type ContactTab = "rfq" | "supplier";
type ContactExperienceProps = {
  searchParams: string;
};

export default function ContactExperience({
  searchParams,
}: ContactExperienceProps) {
  const router = useRouter();
  const selectedTab: ContactTab =
    new URLSearchParams(searchParams).get("tab") === "supplier"
      ? "supplier"
      : "rfq";
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const product = new URLSearchParams(searchParams).get("product") ?? "";

  function selectTab(tab: ContactTab) {
    const params = new URLSearchParams(searchParams);
    if (tab === "rfq") {
      params.delete("tab");
    } else {
      params.set("tab", tab);
    }

    const query = params.toString();
    router.replace(query ? `/contact?${query}` : "/contact", {
      scroll: false,
    });
    setSubmitted(false);
    setErrors({});
  }

  function clearFieldError(event: React.ChangeEvent<HTMLFormElement>) {
    const target = event.target;
    if (
      !(target instanceof HTMLInputElement) &&
      !(target instanceof HTMLTextAreaElement) &&
      !(target instanceof HTMLSelectElement)
    ) {
      return;
    }
    if (!target.name || !errors[target.name]) return;

    setErrors((current) => {
      const next = { ...current };
      delete next[target.name];
      return next;
    });
  }

  function errorMessage(name: string) {
    return (
      <p id={`${name}-error`} className="mt-1 text-sm text-red-700" role="alert">
        {errors[name]}
      </p>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-6">
          <div role="tablist" aria-label="Enquiry type" className="inline-flex flex-wrap rounded-lg bg-slate-100 p-1">
            <button
              id="rfq-tab"
              type="button"
              role="tab"
              aria-selected={selectedTab === "rfq"}
              aria-controls="contact-panel"
              tabIndex={selectedTab === "rfq" ? 0 : -1}
              onClick={() => selectTab("rfq")}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight") {
                  event.preventDefault();
                  selectTab("supplier");
                  document.getElementById("supplier-tab")?.focus();
                } else if (event.key === "ArrowLeft") {
                  event.preventDefault();
                  selectTab("supplier");
                  document.getElementById("supplier-tab")?.focus();
                }
              }}
              className="min-h-11 rounded-md px-4 py-2 text-xs font-semibold text-slate-800 aria-selected:bg-[#1A1D20] aria-selected:text-white focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2"
            >
              OEM / Tier-1 RFQ
            </button>
            <button
              id="supplier-tab"
              type="button"
              role="tab"
              aria-selected={selectedTab === "supplier"}
              aria-controls="contact-panel"
              tabIndex={selectedTab === "supplier" ? 0 : -1}
              onClick={() => selectTab("supplier")}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                  event.preventDefault();
                  selectTab("rfq");
                  document.getElementById("rfq-tab")?.focus();
                }
              }}
              className="min-h-11 rounded-md px-4 py-2 text-xs font-semibold text-slate-800 aria-selected:bg-[#1A1D20] aria-selected:text-white focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2"
            >
              Supplier Enquiry
            </button>
          </div>

          <section
            id="contact-panel"
            role="tabpanel"
            aria-labelledby={selectedTab === "rfq" ? "rfq-tab" : "supplier-tab"}
            tabIndex={0}
            className="focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2"
          >
            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-8 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[#1A1D20]">
                  Concept demo: nothing was sent.
                </h2>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="min-h-11 text-sm font-semibold text-[#9A3412] hover:underline"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form
                noValidate
                onChange={clearFieldError}
                onSubmit={(event) => {
                  event.preventDefault();
                  const nextErrors = validateForm(event.currentTarget);
                  setErrors(nextErrors);
                  if (Object.keys(nextErrors).length > 0) return;
                  setSubmitted(true);
                }}
                className="border border-slate-200 rounded-lg p-6 sm:p-8 bg-white space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 mb-1">Name *</label>
                    <input id="contact-name" name="name" required type="text" aria-invalid={Boolean(errors.name)} aria-describedby="name-error" className="min-h-11 w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2" />
                    {errorMessage("name")}
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-xs font-semibold text-slate-700 mb-1">Company *</label>
                    <input id="company" name="company" required type="text" aria-invalid={Boolean(errors.company)} aria-describedby="company-error" className="min-h-11 w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2" />
                    {errorMessage("company")}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 mb-1">Email *</label>
                    <input id="contact-email" name="email" required type="email" aria-invalid={Boolean(errors.email)} aria-describedby="email-error" className="min-h-11 w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2" />
                    {errorMessage("email")}
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700 mb-1">Phone *</label>
                    <input id="contact-phone" name="phone" required type="tel" aria-invalid={Boolean(errors.phone)} aria-describedby="phone-error" className="min-h-11 w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2" />
                    {errorMessage("phone")}
                  </div>
                  <div>
                    <label htmlFor="segment" className="block text-xs font-semibold text-slate-700 mb-1">Segment *</label>
                    <select id="segment" name="segment" required defaultValue="" aria-invalid={Boolean(errors.segment)} aria-describedby="segment-error" className="min-h-11 w-full rounded border border-slate-300 px-3.5 py-2 text-sm bg-white focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2">
                      <option value="" disabled>Select a segment</option>
                      {SEGMENTS.filter((segment) => segment.id !== "all").map((segment) => (
                        <option key={segment.id} value={segment.id}>{segment.label}</option>
                      ))}
                    </select>
                    {errorMessage("segment")}
                  </div>
                  <div>
                    <label htmlFor="product-family" className="block text-xs font-semibold text-slate-700 mb-1">Product Family *</label>
                    <input id="product-family" name="productFamily" required type="text" defaultValue={product} aria-invalid={Boolean(errors.productFamily)} aria-describedby="productFamily-error" className="min-h-11 w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2" />
                    {errorMessage("productFamily")}
                  </div>
                  <div>
                    <label htmlFor="quantity" className="block text-xs font-semibold text-slate-700 mb-1">Quantity (optional)</label>
                    <input id="quantity" name="quantity" type="number" min="0" aria-invalid={Boolean(errors.quantity)} aria-describedby="quantity-error" className="min-h-11 w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2" />
                    {errorMessage("quantity")}
                  </div>
                  <div>
                    <label htmlFor="application" className="block text-xs font-semibold text-slate-700 mb-1">Application *</label>
                    <input id="application" name="application" required type="text" aria-invalid={Boolean(errors.application)} aria-describedby="application-error" className="min-h-11 w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2" />
                    {errorMessage("application")}
                  </div>
                </div>

                <div>
                  <label htmlFor="drawing-upload" className="block text-xs font-semibold text-slate-700 mb-1">Drawing upload</label>
                  <input id="drawing-upload" name="drawingUpload" disabled value="[Drawing upload: to be confirmed]" readOnly className="min-h-11 w-full rounded border border-slate-300 bg-slate-100 px-3.5 py-2 text-sm text-slate-700" />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-slate-700 mb-1">Message *</label>
                  <textarea id="message" name="message" required rows={4} aria-invalid={Boolean(errors.message)} aria-describedby="message-error" className="w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2" />
                  {errorMessage("message")}
                </div>

                <button type="submit" className="min-h-11 rounded bg-[#F26522] px-6 py-2.5 text-sm font-semibold text-[#0F1115] hover:bg-[#ff7331] transition-colors">
                  {selectedTab === "rfq" ? "Submit OEM RFQ" : "Submit Supplier Enquiry"}
                </button>
                <p className="text-xs text-slate-600">Concept demo only. Information entered here is not sent.</p>
              </form>
            )}
          </section>
        </div>

        <aside className="lg:col-span-5 space-y-4">
          <h2 className="text-lg font-bold text-[#1A1D20]">Registered Office</h2>
          <div className="border border-slate-200 rounded-lg p-5 bg-white space-y-3">
            <p className="flex items-start gap-2 text-sm text-slate-700">
              <MapPin className="w-4 h-4 text-[#F26522] shrink-0 mt-0.5" aria-hidden="true" />
              <span>14/1, Mathura Road, Faridabad - 121003, Haryana, India</span>
            </p>
            <p className="flex items-center gap-2 text-sm text-slate-700">
              <Phone className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
              <a href="tel:+911292251400" className="underline underline-offset-2">+91-129-2251400</a>
            </p>
            <p className="text-sm text-slate-700">
              Email: <a href="mailto:talbros@talbros.com" className="text-[#9A3412] underline underline-offset-2">talbros@talbros.com</a>
            </p>
            <p className="text-sm text-slate-600">[Division contact: to be confirmed]</p>
          </div>
          <a
            href="https://investors.talbros.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#9A3412] underline underline-offset-2"
          >
            Investor information
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </aside>
      </div>
    </>
  );
}
