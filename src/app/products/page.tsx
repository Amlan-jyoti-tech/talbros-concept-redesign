import { Suspense } from "react";
import { createPageMetadata } from "@/app/metadata";
import ProductExplorer from "@/components/ProductExplorer";

export const metadata = createPageMetadata(
  "Products & Technologies",
  "Explore Talbros Automotive Components Ltd. products and technologies, and filter sealing, forging, chassis, rubber moulded parts, and hoses by vehicle segment.",
  "/products",
);

export default function ProductsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="border-b border-slate-200 pb-8">
        <span className="text-xs font-mono uppercase tracking-wider text-[#9A3412] font-semibold">
          Product & Application Matrix
        </span>
        <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-[#1A1D20] mt-1">
          Products & Technologies
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl mt-3">
          Browse Talbros Group product families by mobility segment. Segment
          mappings without explicit source evidence are clearly marked for
          confirmation.
        </p>
      </div>
      <Suspense
        fallback={
          <p className="py-6 text-sm text-slate-600">
            Loading product matrix...
          </p>
        }
      >
        <ProductExplorer />
      </Suspense>
    </div>
  );
}
