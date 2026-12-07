import Link from "next/link";
import { CheckCircle2, Wrench, Shield, ArrowRight } from "lucide-react";
import { DIVISIONS } from "@/data/talbrosData";
import { createPageMetadata } from "@/app/metadata";

export const metadata = createPageMetadata(
  "Divisions & Joint Ventures",
  "Review Talbros Sealing, Forging, Marelli Talbros Chassis Systems, and Talbros Marugo Rubber capabilities, product ranges, markets, and certifications.",
  "/divisions",
);

export default function DivisionsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="border-b border-slate-200 pb-8">
        <span className="text-xs font-mono uppercase tracking-wider text-[#9A3412] font-semibold">
          Manufacturing & R&D Infrastructure
        </span>
        <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-[#1A1D20] mt-1">
          Divisions & Joint Ventures
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl mt-3">
          Detailed technical breakdown of Talbros Group’s wholly owned manufacturing divisions and international joint ventures with Marelli (Italy) and Marugo Rubber (Japan).
        </p>
      </div>

      <div className="space-y-10">
        {DIVISIONS.map((div) => (
          <section
            key={div.id}
            id={div.id}
            className="scroll-mt-24 border border-slate-200 rounded-lg bg-white overflow-hidden"
          >
            <div className="bg-[#1A1D20] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#F26522]">
                  <span>{div.type}</span>
                  <span>·</span>
                  <span>Est. {div.established}</span>
                </div>
                {"establishedNote" in div && (
                  <p className="mt-1 text-xs text-slate-300">{div.establishedNote}</p>
                )}
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold mt-1">
                  {div.name}
                </h2>
              </div>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center gap-1.5 rounded bg-[#F26522] px-4 py-2 text-xs font-semibold text-[#0F1115] hover:bg-[#ff7331] self-start md:self-auto"
              >
                Enquire with Division
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{div.summary}</p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2">
                <div>
                  <h3 className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold mb-3">
                    <Wrench className="w-4 h-4 text-[#F26522]" />
                    Manufacturing & QC Capabilities
                  </h3>
                  <ul className="space-y-2.5">
                    {div.capabilities.map((cap) => (
                      <li key={cap} className="text-sm text-slate-700 flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F26522] shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold mb-3">
                    Core Product Portfolio
                  </h3>
                  <ul className="space-y-2">
                    {div.products.map((prod) => (
                      <li key={prod} className="text-sm text-slate-700 flex items-start gap-2">
                        <span className="text-[#F26522] font-bold">•</span>
                        <span>{prod}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Shield className="w-4 h-4 text-slate-400" />
                  <span className="text-xs font-semibold text-slate-600">Certifications:</span>
                  {div.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="text-xs font-mono bg-slate-100 text-slate-800 px-2.5 py-0.5 rounded"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
                <div className="text-xs text-slate-500">
                  <strong className="text-slate-700">Target Markets:</strong> {div.markets}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}