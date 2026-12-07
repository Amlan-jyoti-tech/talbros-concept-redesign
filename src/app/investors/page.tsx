import { FileText, ExternalLink, Video } from "lucide-react";
import { MEDIA_INTERVIEWS, SEBI_CATEGORIES } from "@/data/talbrosData";
import { createPageMetadata } from "@/app/metadata";

export const metadata = createPageMetadata(
  "Investors",
  "Visit the Talbros Automotive Components Ltd. investor hub for SEBI Regulation 46 disclosure categories, financial information, and third-party media references.",
  "/investors",
);

export default function InvestorsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="border-b border-slate-200 pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-[#9A3412] font-semibold">
            Listed Entity · SEBI LODR Regulation 46
          </span>
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-[#1A1D20] mt-1">
            Investor Relations Hub
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mt-2">
            Consolidated statutory disclosures, annual reports, quarterly financial results, and corporate governance filings in one structured portal.
          </p>
        </div>

        <div className="bg-[#1A1D20] text-white p-4 rounded-lg border border-slate-700 shrink-0">
          <a
            href="https://investors.talbros.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-white hover:text-[#F26522]"
          >
            Official Statutory Portal (investors.talbros.com)
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <p className="mt-2 text-xs text-slate-300">[Live stock price: link out]</p>
        </div>
      </div>

      {/* SEBI Reg 46 Grid */}
      <section>
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#1A1D20] mb-4">
          SEBI Regulation 46 Statutory Disclosures
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SEBI_CATEGORIES.map((category) => (
            <a
              key={category}
              href="https://investors.talbros.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group border border-slate-200 rounded-lg p-5 bg-white hover:border-[#F26522] transition-all flex items-start justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-[#F26522] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-sm text-[#1A1D20] group-hover:text-[#9A3412]">
                    {category}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    View disclosures on the official investor portal.
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#F26522] shrink-0" />
            </a>
          ))}
        </div>
      </section>

      {/* Third-Party Media Interviews (Explicitly labeled per audit rule) */}
      <section className="bg-[#F4F6F8] border border-slate-200 rounded-lg p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-mono uppercase text-slate-600 font-semibold mb-1">
          <Video className="w-4 h-4 text-red-600" />
          Third-Party Media & Management Interviews
        </div>
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#1A1D20] mb-4">
          Earnings & Media Coverage
        </h2>
        <div className="divide-y divide-slate-200 bg-white rounded border border-slate-200">
          {MEDIA_INTERVIEWS.map((item) => (
            <div key={item.title} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-mono text-[#9A3412] font-semibold">{item.date}</span>
                <p className="text-sm font-medium text-[#1A1D20] mt-0.5">{item.title}</p>
              </div>
              <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2.5 py-1 rounded self-start sm:self-center shrink-0">
                Third-Party Media
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}