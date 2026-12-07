"use client";

import { useRef, useState } from "react";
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
import GasketExperience from "@/components/GasketExperience";
import HomeScrollReveals from "@/components/HomeScrollReveals";

const DIVISION_ICONS: Record<string, typeof Layers> = {
  sealing: Layers,
  forging: Cog,
  "marelli-jv": Cpu,
  "marugo-jv": Activity,
};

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
  const homeRef = useRef<HTMLDivElement>(null);
  const activeDivision = DIVISIONS.find((d) => d.id === activeDivId) || DIVISIONS[0];

  return (
    <div ref={homeRef}>
      <HomeScrollReveals rootRef={homeRef} />
      <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#1c1f23] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 -top-40 h-[34rem] w-[34rem] rounded-full border border-[#F26522]/30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-28 h-[30rem] w-[30rem] rounded-full border border-[#F26522]/15"
        />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-16">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded border border-[#F26522]/40 bg-[#F26522]/10 px-3.5 py-1.5 text-xs font-mono text-[#ff8547]">
              <ShieldCheck className="w-4 h-4 text-[#F26522]" />
              Since 1956
            </div>

            <h1 className="max-w-xl font-[family-name:var(--font-space-grotesk)] text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl lg:text-[4.25rem]">
              Move the Auto World
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              With over six decades of experience, Talbros Group has established a strong global presence.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center gap-2 rounded bg-[#F26522] px-5 py-3 text-sm font-semibold text-[#1c1f23] shadow-[0_0_25px_rgba(242,101,34,0.2)] transition-colors hover:bg-[#ff7331]"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/products"
                className="inline-flex min-h-11 items-center gap-2 rounded border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Explore Products
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-5 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.id}>
                  <div className={`font-[family-name:var(--font-space-grotesk)] font-bold text-white ${stat.verified ? "text-2xl" : "text-sm break-words"}`}>
                    {stat.value}
                  </div>
                  <div className="text-xs font-medium text-slate-300">{stat.label}</div>
                  {stat.subtext && (
                    <div className="mt-0.5 text-[10px] font-mono leading-snug text-amber-300">
                      {stat.subtext}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex min-h-[19rem] items-center justify-center lg:col-span-6 lg:min-h-[30rem]">
            <GasketExperience />
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-[#f7f8f9] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            data-reveal="heading"
            className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-[#1c1f23] sm:text-3xl"
          >
            Interactive Division Blueprint
          </h2>
          <div
            data-reveal="card"
            className="mt-7 space-y-5 rounded-2xl border border-[#343a40] bg-[#1c1f23] p-4 text-white shadow-xl sm:p-6"
          >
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
                    className={`min-h-11 rounded border px-3 py-2 text-left transition-all focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2 ${
                      isSelected
                        ? "border-[#F26522] bg-[#F26522] text-[#1c1f23] shadow-md"
                        : "border-white/10 bg-[#121519] text-slate-300 hover:border-white/30"
                    }`}
                  >
                    <div className="text-xs font-bold truncate">{div.shortName}</div>
                    <div className={`text-[10px] font-mono mt-0.5 ${isSelected ? "text-[#1c1f23]" : "text-slate-300"}`}>
                      {div.established}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Dynamic CAD Schematic Display */}
            <div className="flex h-56 items-center justify-center rounded-lg border border-white/10 bg-[#121519] p-2">
              <DivisionSchematic divisionId={activeDivision.id} />
            </div>

            {/* Live Spec Readout */}
            <div className="flex flex-col justify-between gap-4 rounded-lg border border-white/10 bg-[#121519] p-4 sm:flex-row sm:items-center">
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

      <section className="border-b border-slate-200 bg-[#f7f8f9] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#9A3412] font-bold">
                Application Coverage
              </span>
              <h2
                data-reveal="heading"
                className="mt-1 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-[#1c1f23] sm:text-3xl"
              >
                Engineered for 6 Mobility Sectors
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1c1f23] hover:text-[#9A3412] transition-colors"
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
                data-reveal="card"
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-[#F26522] hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div className="h-11 w-11 rounded-lg bg-[#1c1f23] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    {SEGMENT_ICONS[seg.id]}
                  </div>
                  <div>
                    <div className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-[#1c1f23] group-hover:text-[#9A3412] transition-colors">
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

      <section className="bg-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-9 max-w-2xl sm:mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-[#9A3412] font-bold">
              Manufacturing & Joint Ventures
            </span>
            <h2
              data-reveal="heading"
              className="mt-1 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-[#1c1f23] sm:text-3xl"
            >
              Four Specialized Engineering Divisions
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              The company states its commitment to “zero defect market-driven products.”
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DIVISIONS.map((div) => {
              const Icon = DIVISION_ICONS[div.id] ?? Layers;
              return (
                <div
                  key={div.id}
                  data-reveal="card"
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-[#1c1f23] hover:shadow-lg sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-mono font-semibold px-3 py-1 rounded bg-[#1c1f23] text-white">
                        {div.type}
                      </span>
                      <div className="h-9 w-9 rounded-lg bg-orange-50 flex items-center justify-center text-[#F26522]">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#1c1f23]">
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

      <section className="border-t border-white/10 bg-[#1c1f23] py-14 text-white sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[#F26522] text-xs font-mono uppercase tracking-wider mb-2">
                <Globe2 className="w-4 h-4" />
                Global Technology Alliances
              </div>
              <h2
                data-reveal="heading"
                className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight sm:text-3xl"
              >
                Italian & Japanese Engineering Partnerships
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded bg-[#F26522] px-5 py-2.5 text-xs font-semibold text-[#1c1f23] hover:bg-[#ff7331] self-start md:self-auto"
            >
              Start OEM Technical Discussion
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div data-reveal="card" className="rounded-xl border border-white/10 bg-[#25292e] p-6 transition-colors hover:border-[#F26522]/50">
              <div className="text-xs font-mono text-[#F26522]">ITALY · 50:50 JOINT VENTURE</div>
              <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold text-lg mt-1.5">
                Marelli Suspension Systems Italy SpA
              </h3>
              <p className="text-xs text-slate-300 mt-2.5 leading-relaxed">
                Chassis, suspension, BIW structural components, and EV battery cradles with CAE & bench-test validation via Marelli Ride Dynamics.
              </p>
            </div>

            <div data-reveal="card" className="rounded-xl border border-white/10 bg-[#25292e] p-6 transition-colors hover:border-[#F26522]/50">
              <div className="text-xs font-mono text-[#F26522]">JAPAN · TECHNICAL AGREEMENT (2008)</div>
              <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold text-lg mt-1.5">
                Sanwa Packing Industry Co. Ltd.
              </h3>
              <p className="text-xs text-slate-300 mt-2.5 leading-relaxed">
                NVH heat shields and advanced post-coating technology for multi-layer steel (MLS) cylinder head gaskets.
              </p>
            </div>

            <div data-reveal="card" className="rounded-xl border border-white/10 bg-[#25292e] p-6 transition-colors hover:border-[#F26522]/50">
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

      <section className="bg-white py-14 sm:py-16">
        <div
          data-reveal="card"
          className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#1c1f23] px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full border border-[#F26522]/40"
          />
          <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight sm:text-3xl">
                Move the Auto World
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center gap-2 rounded bg-[#F26522] px-5 py-3 text-sm font-semibold text-[#1c1f23] transition-colors hover:bg-[#ff7331]"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products"
                className="inline-flex min-h-11 items-center rounded border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Explore Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}