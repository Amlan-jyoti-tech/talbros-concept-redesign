import Link from "next/link";
import { Filter, CheckCircle2, AlertTriangle, ArrowUpRight } from "lucide-react";
import { PRODUCTS, SEGMENTS, SegmentId } from "@/data/talbrosData";

type ProductExplorerProps = {
  searchParams: Record<string, string | string[] | undefined>;
};

export default function ProductExplorer({
  searchParams,
}: ProductExplorerProps) {
  const segmentParam = searchParams.segment;
  const selectedSegment =
    typeof segmentParam === "string"
      ? SEGMENTS.find((segment) => segment.id === segmentParam)?.id ?? "all"
      : "all";

  const filteredProducts =
    selectedSegment === "all"
      ? PRODUCTS
      : PRODUCTS.filter(
          (product) =>
            product.segments.includes(selectedSegment) ||
            !product.mappingVerified,
        );

  function segmentHref(segment: SegmentId) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(searchParams)) {
      if (key === "segment" || value === undefined) continue;
      if (Array.isArray(value)) {
        value.forEach((item) => params.append(key, item));
      } else {
        params.set(key, value);
      }
    }
    if (segment !== "all") params.set("segment", segment);
    const query = params.toString();
    return query ? `/products?${query}` : "/products";
  }

  return (
    <>
      {/* Segment Filter Bar */}
      <div className="py-6 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-slate-500 mr-2">
          <Filter className="w-3.5 h-3.5" />
          <span id="segment-filter-label">Filter by Segment:</span>
        </span>
        <div role="group" aria-labelledby="segment-filter-label" className="flex flex-wrap gap-2">
          {SEGMENTS.map((segment) => (
            <Link
              key={segment.id}
              href={segmentHref(segment.id)}
              prefetch={false}
              scroll={false}
              aria-current={selectedSegment === segment.id ? "page" : undefined}
              className={`inline-flex min-h-11 items-center px-3.5 py-1.5 rounded text-xs font-semibold transition-colors ${
                selectedSegment === segment.id
                  ? "bg-[#1A1D20] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {segment.label}
            </Link>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {filteredProducts.length} product families shown for{" "}
        {SEGMENTS.find((segment) => segment.id === selectedSegment)?.label}.
      </p>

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
                  className="text-xs font-mono font-semibold text-[#9A3412] hover:underline"
                >
                  {product.division}
                </Link>
                {product.mappingVerified ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    <CheckCircle2 className="w-3 h-3" />
                    Explicit source mapping
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-amber-800 bg-amber-50 px-2 py-0.5 rounded">
                    <AlertTriangle className="w-3 h-3" />
                    [segment mapping to be confirmed]
                  </span>
                )}
              </div>

              <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#1A1D20]">
                {product.name}
              </h2>
              <p className="text-xs font-mono text-slate-600 mt-2 bg-slate-50 p-2.5 rounded border border-slate-100">
                {product.specs}
              </p>

              <div className="mt-4">
                <span className="text-[11px] uppercase tracking-wider text-slate-600 font-semibold block mb-1.5">
                  Applicable Segments
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.segments.length > 0 ? product.segments.map((segId) => {
                    const segObj = SEGMENTS.find((s) => s.id === segId);
                    return (
                      <span
                        key={segId}
                        className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded"
                      >
                        {segObj?.label}
                      </span>
                    );
                  }) : (
                    <span className="text-[11px] bg-amber-50 text-amber-900 px-2 py-1 rounded">
                      [segment mapping to be confirmed]
                    </span>
                  )}
                </div>
                {product.mappingVerified && (
                  <p className="text-[11px] text-slate-600 mt-2">
                    Other product/segment pairs: [segment mapping to be confirmed].
                  </p>
                )}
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
                className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-[#9A3412] hover:underline"
              >
                Request RFQ for this Part
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}