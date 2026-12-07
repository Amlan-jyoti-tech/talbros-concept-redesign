"use client";

import { useState } from "react";
import { CheckCircle2, Briefcase } from "lucide-react";

export default function CareersPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-slate-200 pb-6">
        <span className="text-xs font-mono uppercase tracking-wider text-[#F26522] font-semibold">
          Join Our Team
        </span>
        <h1 className="font-[family-name:var(--font-space)] text-3xl sm:text-4xl font-bold text-[#1A1D20] mt-1">
          Careers at Talbros
        </h1>
        <p className="text-slate-600 text-sm sm:text-base mt-2">
          Build precision automotive engineering solutions across our manufacturing plants and R&D divisions. Submit your profile directly to our HR team.
        </p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-xs text-amber-900 flex items-center gap-2.5">
        <Briefcase className="w-4 h-4 shrink-0 text-amber-700" />
        <span>
          <strong>Current Openings:</strong> [Specific job openings: to be confirmed by HR]. Open applications for engineering, quality, and plant operations are accepted below.
        </span>
      </div>

      {submitted ? (
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-8 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
          <h2 className="font-[family-name:var(--font-space)] text-xl font-bold text-[#1A1D20]">
            Application Received (Concept Demo)
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Thank you for your interest in Talbros Automotive Components Ltd. In production, this form routes directly to HR recruitment workflows.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="text-xs font-semibold text-[#F26522] hover:underline pt-2"
          >
            Submit another application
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">First Name *</label>
              <input
                required
                type="text"
                className="w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus:border-[#F26522] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Last Name *</label>
              <input
                required
                type="text"
                className="w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus:border-[#F26522] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Preferred Division</label>
              <select className="w-full rounded border border-slate-300 px-3.5 py-2 text-sm bg-white focus:border-[#F26522] focus:outline-none">
                <option>Sealing & NVH Division</option>
                <option>Forging Division</option>
                <option>Marelli Talbros Chassis Systems (JV)</option>
                <option>Talbros Marugo Rubber (JV)</option>
                <option>Corporate / Finance / IT</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Resume / Portfolio Link *</label>
              <input
                required
                type="url"
                placeholder="https://drive.google.com/..."
                className="w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus:border-[#F26522] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Cover Note / Key Skills *</label>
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
            Submit Application
          </button>
        </form>
      )}
    </div>
  );
}