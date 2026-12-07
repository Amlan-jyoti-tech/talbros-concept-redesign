"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Globe2,
  CheckCircle2,
  Cpu,
  Layers,
  Cog,
  Activity,
  Car,
  Truck,
  Zap,
  Bike,
  Tractor,
  Factory,
} from "lucide-react";
import { DIVISIONS, SEGMENTS, STATS } from "@/data/talbrosData";
import { DivisionSchematic } from "@/components/EngineeringVisuals";

const SEGMENT_ICONS: Record<string, React.ReactNode> = {
  passenger: <Car className="w-5 h-5 text-[#F26522]" />,
  commercial: <Truck className="w-5 h-5 text-[#F26522]" />,
  ev: <Zap className="w-5 h-5 text-[#F26522]" />,
  "two-three-wheeler": <Bike className="w-5 h-5 text-[#F26522]" />,
  "agri-offroad": <Tractor className="w-5 h-5 text-[#F26522]" />,
  industrial: <Factory className="w-5 h-5 text-[#F26522]" />,
};

export default function HomePage() {
  const [activeDivId, setActiveDivId] = useState(DIVISIONS[0].id);
  const activeDivision = DIVISIONS.find((d) => d.id === activeDivId) || DIVISIONS[0];

  return (
    <div>
      {/* 1. HERO: Precision CAD Grid + Interactive Division Blueprint Inspector */}
      <section className="bg-cad-grid text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded bg-[#F26522]/15 border border-[#F26522]/40 px-3.5 py-1.5 text-xs font-mono text-[#ff8547]">
              <ShieldCheck className="w-4 h-4 text-[#F26522]" />
              Since 1956
            </div>

            <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.06]">
              Move the Auto World.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F26522] to-[#ff9763]">
                Automotive components and solutions.
              </span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
              Explore Talbros sealing, forging, chassis, anti-vibration products, and hoses.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded bg-[#F26522] px-6 py-3.5 text-sm font-semibold text-[#0F1115] hover:bg-[#ff7331] shadow-[0_0_25px_rgba(242,101,34,0.35)] transition-all"
              >
                Explore Product Matrix
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Request OEM Quote (RFQ)
              </Link>
            </div>

            {/* Verified Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/10">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <div className={`font-[family-name:var(--font-space-grotesk)] font-bold text-white ${stat.verified ? "text-2xl" : "text-sm break-words"}`}>
                    {stat.value}
                  </div>
                  <div className="text-xs font-medium text-slate-300">{stat.label}</div>
                  {stat.subtext && (
                    <div className="text-[10px] font-mono text-amber-300 mt-0.5">
                      {stat.subtext}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Interactive CAD Hardware Console */}
          <div className="lg:col-span-6 bg-[#161920]/90 border border-white/15 rounded-xl p-5 sm:p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F26522] animate-pulse" />
                <span className="text-xs font-mono uppercase tracking-wider text-slate-300">
                  Interactive Division Blueprint
                </span>
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                {activeDivision.type}
              </span>
            </div>

            {/* Interactive Division Selector Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {DIVISIONS.map((div) => {
                const isSelected = div.id === activeDivId;
                return (
                  <button
                    key={div.id}
                    type="button"
                    onClick={() => setActiveDivId(div.id)}
                    className={`min-h-11 px-3 py-2 rounded text-left transition-all border focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2 ${
                      isSelected
                        ? "bg-[#F26522] border-[#F26522] text-[#0F1115] shadow-md"
                        : "bg-[#0F1115] border-white/10 text-slate-300 hover:border-white/30"
                    }`}
                  >
                    <div className="text-xs font-bold truncate">{div.shortName}</div>
                    <div className={`text-[10px] font-mono mt-0.5 ${isSelected ? "text-white/90" : "text-slate-300"}`}>
                      {div.established === "[Figure under verification]"
                        ? "[Figure under verification]"
                        : div.established}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Dynamic CAD Schematic Display */}
            <div className="bg-[#0B0D10] rounded-lg border border-white/10 p-2 h-56 flex items-center justify-center">
              <DivisionSchematic divisionId={activeDivision.id} />
            </div>

            {/* Live Spec Readout */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0F1115] p-4 rounded-lg border border-white/10">
              <div>
                <div className="text-sm font-bold text-white">{activeDivision.name}</div>
                <div className="text-xs text-slate-400 mt-0.5">
                  {activeDivision.capabilities[0]}
                </div>
              </div>
              <Link
                href={`/divisions#${activeDivision.id}`}
                className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#F26522] hover:underline shrink-0"
              >
                Full Spec Sheet →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MOBILITY SEGMENTS: Clean Light CAD Grid Section */}
      <section className="bg-cad-light border-b border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#9A3412] font-bold">
                Application Coverage
              </span>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#0F1115] mt-1">
                Engineered for 6 Mobility Sectors
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F1115] hover:text-[#9A3412] transition-colors"
            >
              Open Interactive Product Filter
              <ArrowRight className="w-4 h-4 text-[#F26522]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SEGMENTS.filter((s) => s.id !== "all").map((seg) => (
              <Link
                key={seg.id}
                href={`/products?segment=${seg.id}`}
                className="group bg-white border border-slate-200/90 hover:border-[#F26522] rounded-lg p-5 shadow-xs hover:shadow-md transition-all flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="h-11 w-11 rounded-lg bg-[#0F1115] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    {SEGMENT_ICONS[seg.id]}
                  </div>
                  <div>
                    <div className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-[#0F1115] group-hover:text-[#9A3412] transition-colors">
                      {seg.label}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Explore segment product mappings
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#F26522] group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FOUR ENGINEERING PILLARS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#9A3412] font-bold">
              Manufacturing & Joint Ventures
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-[#0F1115] mt-1">
              Four Specialized Engineering Divisions
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              The company states its commitment to “zero defect market-driven products.”
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DIVISIONS.map((div, index) => {
              const icons = [Layers, Cog, Cpu, Activity];
              const Icon = icons[index % icons.length];
              return (
                <div
                  key={div.id}
                  className="group border border-slate-200 rounded-xl p-7 bg-white hover:border-[#0F1115] hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-mono font-semibold px-3 py-1 rounded bg-[#0F1115] text-white">
                        {div.type}
                      </span>
                      <div className="h-9 w-9 rounded-lg bg-orange-50 flex items-center justify-center text-[#F26522]">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#0F1115]">
                      {div.name}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                      {div.summary}
                    </p>

                    <div className="mt-5 pt-4 border-t border-slate-100">
                      <div className="text-[11px] font-mono font-semibold text-slate-600 uppercase mb-2.5">
                        Primary Product Lines
                      </div>
                      <ul className="space-y-1.5">
                        {div.products.slice(0, 3).map((item) => (
                          <li key={item} className="text-xs text-slate-700 flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#F26522] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {div.certifications.slice(0, 2).map((cert) => (
                        <span
                          key={cert}
                          className="text-[10px] font-mono bg-slate-100 text-slate-700 px-2 py-0.5 rounded"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/divisions#${div.id}`}
                      className="min-h-11 inline-flex items-center text-xs font-bold text-[#9A3412] group-hover:underline"
                    >
                      Inspect Capabilities →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. INTERNATIONAL ALLIANCES */}
      <section className="bg-[#0F1115] text-white py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[#F26522] text-xs font-mono uppercase tracking-wider mb-2">
                <Globe2 className="w-4 h-4" />
                Global Technology Alliances
              </div>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold">
                Italian & Japanese Engineering Partnerships
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded bg-[#F26522] px-5 py-2.5 text-xs font-semibold text-[#0F1115] hover:bg-[#ff7331] self-start md:self-auto"
            >
              Start OEM Technical Discussion
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-white/10 rounded-xl p-6 bg-[#161920] hover:border-[#F26522]/50 transition-colors">
              <div className="text-xs font-mono text-[#F26522]">ITALY · 50:50 JOINT VENTURE</div>
              <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold text-lg mt-1.5">
                Marelli Suspension Systems Italy SpA
              </h3>
              <p className="text-xs text-slate-300 mt-2.5 leading-relaxed">
                Chassis, suspension, BIW structural components, and EV battery cradles with CAE & bench-test validation via Marelli Ride Dynamics.
              </p>
            </div>

            <div className="border border-white/10 rounded-xl p-6 bg-[#161920] hover:border-[#F26522]/50 transition-colors">
              <div className="text-xs font-mono text-[#F26522]">JAPAN · TECHNICAL AGREEMENT (2008)</div>
              <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold text-lg mt-1.5">
                Sanwa Packing Industry Co. Ltd.
              </h3>
              <p className="text-xs text-slate-300 mt-2.5 leading-relaxed">
                NVH heat shields and advanced post-coating technology for multi-layer steel (MLS) cylinder head gaskets.
              </p>
            </div>

            <div className="border border-white/10 rounded-xl p-6 bg-[#161920] hover:border-[#F26522]/50 transition-colors">
              <div className="text-xs font-mono text-[#F26522]">JAPAN · JOINT VENTURE (2012)</div>
              <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold text-lg mt-1.5">
                Marugo Rubber Industries Ltd.
              </h3>
              <p className="text-xs text-slate-300 mt-2.5 leading-relaxed">
                Anti-vibration rubber-to-metal bonded components and low-pressure moulded hoses backed by centralised R&D in Japan.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}