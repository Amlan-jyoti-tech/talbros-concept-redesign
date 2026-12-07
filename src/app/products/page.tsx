"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Filter, CheckCircle2, AlertTriangle, ArrowUpRight } from "lucide-react";
import { PRODUCTS, SEGMENTS, SegmentId } from "@/data/talbrosData";

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialSegment = (searchParams.get("segment") as SegmentId) || "all";
  const [selectedSegment, setSelectedSegment] = useState<SegmentId>(
    SEGMENTS.some((s) => s.id === initialSegment) ? initialSegment : "all"
  );

  useEffect(() => {
    const seg = searchParams.get("segment") as SegmentId;
    if (seg && SEGMENTS.some((s) => s.id === seg)) {
      setSelectedSegment(seg);
    }
  }, [searchParams]);

  const filteredProducts =
    selectedSegment === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.segments.includes(selectedSegment));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="border-b border-slate-200 pb-8">
        <span className="text-xs font-mono uppercase tracking-wider text-[#F26522] font-semibold">
          Product & Application Matrix
        </span>
        <h1 className="font-[family-name:var(--font-space)] text-3xl sm:text-4xl font-bold text-[#1A1D20] mt-1">
          Products & Technologies
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl mt-3">
          Filter Talbros Group’s verified engineering portfolio by mobility segment. Unverified segment-to-product mappings from the legacy site are explicitly flagged rather than assumed.
        </p>
      </div>

      {/* Segment Filter Bar */}
      <div className="py-6 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-slate-500 mr-2">
          <Filter className="w-3.5 h-3.5" />
          Filter by Segment:
        </span>
        {SEGMENTS.map((segment) => {
          const active = selectedSegment === segment.id;
          return (
            <button
              key={segment.id}
              type="button"
              onClick={() => setSelectedSegment(segment.id)}
              className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#1A1D20] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {segment.label}
            </button>
          );
        })}
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="border border-slate-200 rounded-lg p-6 bg-white flex flex-col justify-between hover:border-slate-300 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <Link
                  href={`/divisions#${product.divisionSlug}`}
                  className="text-xs font-mono font-semibold text-[#F26522] hover:underline"
                >
                  {product.division}
                </Link>
                {product.mappingVerified ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified Mapping
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-amber-800 bg-amber-50 px-2 py-0.5 rounded">
                    <AlertTriangle className="w-3 h-3" />
                    Mapping: To Be Confirmed
                  </span>
                )}
              </div>

              <h2 className="font-[family-name:var(--font-space)] text-lg font-bold text-[#1A1D20]">
                {product.name}
              </h2>
              <p className="text-xs font-mono text-slate-600 mt-2 bg-slate-50 p-2.5 rounded border border-slate-100">
                {product.specs}
              </p>

              <div className="mt-4">
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block mb-1.5">
                  Applicable Segments
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.segments.map((segId) => {
                    const segObj = SEGMENTS.find((s) => s.id === segId);
                    return (
                      <span
                        key={segId}
                        className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded"
                      >
                        {segObj?.label}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <Link
                href={`/divisions#${product.divisionSlug}`}
                className="text-xs font-medium text-slate-600 hover:text-[#1A1D20]"
              >
                Division Capabilities
              </Link>
              <Link
                href={`/contact?product=${encodeURIComponent(product.name)}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#F26522] hover:underline"
              >
                Request RFQ for this Part
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-sm text-slate-500">Loading product matrix...</div>}>
      <ProductsContent />
    </Suspense>
  );
}