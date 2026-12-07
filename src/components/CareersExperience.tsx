"use client";

import { useState } from "react";
import { CheckCircle2, Briefcase } from "lucide-react";
import { validateForm } from "@/components/validateForm";

export default function CareersExperience() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-slate-200 pb-6">
        <span className="text-xs font-mono uppercase tracking-wider text-[#9A3412] font-semibold">
          Join Our Team
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1A1D20] mt-1">
          Careers at Talbros
        </h1>
        <p className="text-slate-600 text-sm sm:text-base mt-2">
          We are looking for talent. Apply online using this concept-demo form.
        </p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-900 flex items-center gap-2.5">
        <Briefcase className="w-4 h-4 shrink-0 text-amber-700" aria-hidden="true" />
        <span>
          <strong>Current Openings:</strong> [Openings: to be confirmed]
        </span>
      </div>

      {submitted ? (
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-8 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" aria-hidden="true" />
          <h2 className="text-xl font-bold text-[#1A1D20]">
            Concept demo: nothing was sent.
          </h2>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="min-h-11 text-sm font-semibold text-[#9A3412] hover:underline pt-2"
          >
            Submit another application
          </button>
        </div>
      ) : (
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            const nextErrors = validateForm(event.currentTarget);
            setErrors(nextErrors);
            if (Object.keys(nextErrors).length > 0) return;
            setSubmitted(true);
          }}
          className="border border-slate-200 rounded-lg p-6 sm:p-8 bg-white space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="first-name" className="block text-xs font-semibold text-slate-700 mb-1">First Name *</label>
              <input id="first-name" name="firstName" required type="text" aria-invalid={Boolean(errors.firstName)} aria-describedby="first-name-error" className="min-h-11 w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2" />
              <p id="first-name-error" className="mt-1 text-sm text-red-700" role="alert">{errors.firstName}</p>
            </div>
            <div>
              <label htmlFor="last-name" className="block text-xs font-semibold text-slate-700 mb-1">Last Name *</label>
              <input id="last-name" name="lastName" required type="text" aria-invalid={Boolean(errors.lastName)} aria-describedby="last-name-error" className="min-h-11 w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2" />
              <p id="last-name-error" className="mt-1 text-sm text-red-700" role="alert">{errors.lastName}</p>
            </div>
            <div>
              <label htmlFor="career-email" className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
              <input id="career-email" name="email" required type="email" aria-invalid={Boolean(errors.email)} aria-describedby="career-email-error" className="min-h-11 w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2" />
              <p id="career-email-error" className="mt-1 text-sm text-red-700" role="alert">{errors.email}</p>
            </div>
            <div>
              <label htmlFor="career-phone" className="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
              <input id="career-phone" name="phone" required type="tel" aria-invalid={Boolean(errors.phone)} aria-describedby="career-phone-error" className="min-h-11 w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2" />
              <p id="career-phone-error" className="mt-1 text-sm text-red-700" role="alert">{errors.phone}</p>
            </div>
          </div>

          <div>
            <label htmlFor="cv-link" className="block text-xs font-semibold text-slate-700 mb-1">CV Link *</label>
            <input id="cv-link" name="cvLink" required type="url" aria-invalid={Boolean(errors.cvLink)} aria-describedby="cv-link-error" className="min-h-11 w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2" />
            <p id="cv-link-error" className="mt-1 text-sm text-red-700" role="alert">{errors.cvLink}</p>
          </div>

          <div>
            <label htmlFor="career-message" className="block text-xs font-semibold text-slate-700 mb-1">Message *</label>
            <textarea id="career-message" name="message" required rows={4} aria-invalid={Boolean(errors.message)} aria-describedby="career-message-error" className="w-full rounded border border-slate-300 px-3.5 py-2 text-sm focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2" />
            <p id="career-message-error" className="mt-1 text-sm text-red-700" role="alert">{errors.message}</p>
          </div>

          <button type="submit" className="min-h-11 rounded bg-[#F26522] px-6 py-2.5 text-sm font-semibold text-[#0F1115] hover:bg-[#ff7331] transition-colors">
            Submit Application
          </button>
        </form>
      )}
    </div>
  );
}
