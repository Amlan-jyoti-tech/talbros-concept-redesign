"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MapPin, Phone, Mail, FileCheck } from "lucide-react";
import { DIVISIONS, SEGMENTS } from "@/data/talbrosData";

function ContactContent() {
  const searchParams = useSearchParams();
  const [tab, setTab] = useState<"rfq" | "supplier">("rfq");
  const [submitted, setSubmitted] = useState(false);
  const prefilledProduct = searchParams.get("product") || "";

  useEffect(() => {
    if (searchParams.get("tab") === "supplier") setTab("supplier");
  }, [searchParams]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="border-b border-slate-200 pb-8">
        <span className="text-xs font-mono uppercase tracking-wider text-[#F26522] font-semibold">
          Procurement, Engineering & Corporate Enquiries
        </span>
        <h1 className="font-[family-name:var(--font-space)] text-3xl sm:text-4xl font-bold text-[#1A1D20] mt-1">
          OEM RFQ & Contact Portal
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl mt-2">
          Direct technical Request for Quotation (RFQ) workflow for OEM and Tier-1 buyers, alongside supplier onboarding and registered plant locations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Form Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => { setTab("rfq"); setSubmitted(false); }}
              className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors ${
                tab === "rfq" ? "bg-[#1A1D20] text-white" : "text-slate-700 hover:text-[#1A1D20]"
              }`}
            >
              OEM / Tier-1 RFQ Submission
            </button>
            <button
              type="button"
              onClick={() => { setTab("supplier"); setSubmitted(false); }}
              className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors ${
                tab === "supplier" ? "bg-[#1A1D20] text-white" : "text-slate-700 hover:text-[#1A1D20]"
              }`}
            >
              Supplier Enquiry
            </button>
          </div>

          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-8 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h2 className="font-[family-name:var(--font-space)] text-xl font-bold text-[#1A1D20]">
                {tab === "rfq" ? "RFQ Specification Logged" : "Supplier Enquiry Submitted"}
              </h2>
              <p className="text-sm text-slate-600">
                Thank you. Our engineering and commercial team will revert within a few working days.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs font-semibold text-[#F26522] hover:underline"
              >
                Submit another enquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="border border-slate-200 rounded-lg p-6 sm:p-8 bg-white space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {tab === "rfq" ? "Contact Name *" : "Company Name *"}
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus:border-[#F26522] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {tab === "rfq" ? "OEM / Company Name *" : "Contact Person *"}
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus:border-[#F26522] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Work Email *</label>
                  <input
                    required
                    type="email"
                    className="w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus:border-[#F26522] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
                  <input
                    required
                    type="tel"
                    className="w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus:border-[#F26522] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Target Division *</label>
                  <select className="w-full rounded border border-slate-300 px-3.5 py-2 text-sm bg-white focus:border-[#F26522] focus:outline-none">
                    {DIVISIONS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                {tab === "rfq" && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Vehicle Segment *</label>
                    <select className="w-full rounded border border-slate-300 px-3.5 py-2 text-sm bg-white focus:border-[#F26522] focus:outline-none">
                      {SEGMENTS.filter((s) => s.id !== "all").map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {tab === "rfq" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Product Family / Part Name
                    </label>
                    <input
                      type="text"
                      defaultValue={prefilledProduct}
                      placeholder="e.g., MLS Cylinder Head Gasket"
                      className="w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus:border-[#F26522] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Estimated Annual Volume (Units)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 50,000 PPA"
                      className="w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus:border-[#F26522] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {tab === "rfq" && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    CAD / Technical Drawing Link (STEP / PDF)
                  </label>
                  <div className="flex items-center gap-2 border border-dashed border-slate-300 rounded px-3.5 py-2.5 bg-slate-50 text-xs text-slate-500">
                    <FileCheck className="w-4 h-4 text-[#F26522]" />
                    <span>[File upload / PLM link placeholder — attach drawing URL in notes]</span>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Technical Specifications / Message *
                </label>
                <textarea
                  required
                  rows={4}
                  className="w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus:border-[#F26522] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="rounded bg-[#F26522] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#d95315] transition-colors"
              >
                {tab === "rfq" ? "Submit OEM RFQ" : "Submit Supplier Enquiry"}
              </button>
            </form>
          )}
        </div>

        {/* Verified Locations Column */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="font-[family-name:var(--font-space)] text-lg font-bold text-[#1A1D20]">
            Registered Office & Plant Locations
          </h2>
          <p className="text-xs text-slate-500">
            Note: Legacy website lists 5 address blocks; full 9-plant directory is marked [Plant locations list: to be confirmed].
          </p>

          {[
            {
              title: "Registered Office & Sealing HQ",
              address: "14/1, Mathura Road, Faridabad - 121003, Haryana, India",
              phone: "+91-129-2251400 / +91-129-4960400",
            },
            {
              title: "Bawal Industrial Growth Centre Facility",
              address: "Plot No. 39–46, Industrial Growth Centre, Sector 6, Bawal, Distt. Rewari - 123501, Haryana",
              phone: "+91-1284-264441 / 42 / 43",
            },
            {
              title: "IMT Bawal Phase II Facility",
              address: "Plot No. 36, Phase II, Sector 5, IMT Bawal, Rewari - 123501, Haryana",
              phone: "+91-1284-299136",
            },
          ].map((loc) => (
            <div key={loc.title} className="border border-slate-200 rounded-lg p-5 bg-white space-y-2">
              <div className="font-bold text-sm text-[#1A1D20]">{loc.title}</div>
              <div className="flex items-start gap-2 text-xs text-slate-600">
                <MapPin className="w-4 h-4 text-[#F26522] shrink-0 mt-0.5" />
                <span>{loc.address}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{loc.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span>talbros@talbros.com [Division contact: to be confirmed]</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="p-12 text-sm text-slate-500">Loading RFQ portal...</div>}>
      <ContactContent />
    </Suspense>
  );
}