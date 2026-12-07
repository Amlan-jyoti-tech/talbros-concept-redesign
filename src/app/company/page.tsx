import { AlertCircle, Target, Compass, Leaf } from "lucide-react";
import { TIMELINE, LEADERSHIP } from "@/data/talbrosData";
import { createPageMetadata } from "@/app/metadata";

export const metadata = createPageMetadata(
  "Company & Legacy",
  "Learn about Talbros Automotive Components Ltd., history since 1956, vision, mission, leadership, sustainability initiatives, and international joint ventures.",
  "/company",
);

export default function CompanyPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="border-b border-slate-200 pb-8">
        <span className="text-xs font-mono uppercase tracking-wider text-[#9A3412] font-semibold">
          About Talbros Group · Est. 1956
        </span>
        <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-[#1A1D20] mt-1">
          A Global Legacy of Precision & Strategic Alliances
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl mt-3 leading-relaxed">
          Headquartered in Faridabad, Haryana, Talbros Automotive Components Ltd. is a listed Indian automotive component manufacturer. The company states its aim is to pursue “zero defect market-driven products.”
        </p>
      </div>

      {/* Vision & Mission */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#1A1D20] text-white p-8 rounded-lg space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase text-[#F26522]">
            <Target className="w-4 h-4" />
            Our Vision
          </div>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            Talbros Group aims to be a market leader in the automobile industry while maintaining the highest levels of employee satisfaction and stakeholder value. Continuously enhancing our product range, we aspire to be the brand of choice to our global customer base.
          </p>
        </div>

        <div className="bg-[#F4F6F8] border border-slate-200 p-8 rounded-lg space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase text-[#9A3412] font-semibold">
            <Compass className="w-4 h-4" />
            Our Mission
          </div>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            Committed to leading with affordable sealing solutions and automobile components across industries, maintaining a fulfilling workplace, and pursuing “zero defect market-driven products” for automotive and non-automotive customers.
          </p>
        </div>
      </section>

      {/* Legacy Timeline (With Explicit Source Conflict Transparency) */}
      <section>
        <div className="mb-8">
          <span className="text-xs font-mono uppercase tracking-wider text-[#9A3412] font-semibold">
            Milestones
          </span>
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-[#1A1D20] mt-1">
            Corporate & Joint Venture Timeline
          </h2>
        </div>

        <div className="space-y-4">
          {TIMELINE.map((item) => (
            <div
              key={item.id}
              className="border border-slate-200 rounded-lg p-5 bg-white flex flex-col sm:flex-row sm:items-start gap-4"
            >
              <div className="sm:w-36 shrink-0 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#9A3412]">
                {item.year}
              </div>
              <div className="space-y-1.5">
                <h3 className="font-bold text-[#1A1D20] text-base">{item.title}</h3>
                <p className="text-sm text-slate-600">{item.detail}</p>
                {item.conflictNote && (
                  <div className="inline-flex items-center gap-1.5 text-xs text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded mt-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{item.conflictNote}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership & Board */}
      <section>
        <div className="mb-8">
          <span className="text-xs font-mono uppercase tracking-wider text-[#9A3412] font-semibold">
            Governance
          </span>
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-[#1A1D20] mt-1">
            Board of Directors & Executive Leadership
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Roles reflect latest leadership transition entries on talbros.com (effective April 2026).
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {LEADERSHIP.map((person) => (
            <div
              key={person.id}
              className="border border-slate-200 rounded-lg p-5 bg-white hover:border-slate-300 transition-colors"
            >
              <div className="font-bold text-[#1A1D20] text-base">{person.name}</div>
              <div className="text-xs font-medium text-[#9A3412] mt-1">{person.role}</div>
              <div className="text-xs text-slate-500 mt-2 font-mono">{person.tenure}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Sustainability & CSR */}
      <section className="bg-[#F4F6F8] border border-slate-200 rounded-lg p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-mono uppercase text-emerald-700 font-semibold mb-2">
          <Leaf className="w-4 h-4" />
          Sustainability & CSR
        </div>
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#1A1D20]">
          Environmental & Community Initiatives
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {[
            { id: "clean-energy-adoption", title: "Clean Energy Adoption", desc: "Deployment of solar energy systems and PNG gas usage across manufacturing operations." },
            { id: "energy-efficiency", title: "Energy Efficiency", desc: "Implementation of efficient electric systems across plant infrastructure." },
            { id: "community-education-csr", title: "Community & Education CSR", desc: "Partnerships with local schools for children's education and local food distribution initiatives." },
          ].map((item) => (
            <div key={item.id} className="bg-white p-5 rounded border border-slate-200">
              <h3 className="font-bold text-sm text-[#1A1D20]">{item.title}</h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-[11px] font-mono text-slate-500 mt-4">
          Note: Quantified ESG metrics and annual targets are not published on the source website [Metrics: to be confirmed].
        </p>
      </section>
    </div>
  );
}