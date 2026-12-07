"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight, ShieldCheck, Phone } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/company", label: "Company & Legacy" },
  { href: "/products", label: "Products" },
  { href: "/divisions", label: "Divisions & JVs" },
  { href: "/investors", label: "Investors" },
  { href: "/careers", label: "Careers" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 shadow-lg">
      {/* Top Engineering & Statutory Bar */}
      <div className="bg-[#090A0D] text-slate-400 border-b border-white/10 text-[11px] font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-[#F26522]" />
              IATF 16949:2016 Certified Tier-1 OEM Supplier
            </span>
            <span className="hidden md:inline text-slate-600">|</span>
            <span className="hidden md:inline">Faridabad, Haryana · Est. 1956</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+911292251400" className="hidden sm:inline-flex items-center gap-1 hover:text-white">
              <Phone className="w-3 h-3 text-[#F26522]" />
              +91-129-2251400
            </a>
            <Link href="/investors" className="text-[#F26522] hover:underline font-semibold">
              SEBI Reg. 46 Portal →
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-[#0F1115]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Wordmark with Signature Orange Ring */}
          <Link href="/" className="flex items-center gap-3 group">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-[#F26522] bg-[#161920] text-white font-bold text-base tracking-tighter shadow-[0_0_15px_rgba(242,101,34,0.35)] group-hover:shadow-[0_0_20px_rgba(242,101,34,0.6)] transition-shadow">
              T
            </span>
            <div className="flex flex-col">
              <span className="font-[family-name:var(--font-space)] text-2xl font-bold tracking-tight text-white leading-none">
                talbros
              </span>
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#F26522] mt-1">
                Move the Auto World
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors relative py-1 ${
                    active
                      ? "text-white font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#F26522]"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded bg-[#F26522] px-4 py-2 text-sm font-semibold text-white hover:bg-[#ff7331] shadow-[0_0_20px_rgba(242,101,34,0.3)] transition-all"
            >
              Submit OEM RFQ
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 text-slate-300 hover:text-white"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {open && (
          <div className="lg:hidden border-t border-white/10 bg-[#161920] px-4 py-4 space-y-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-sm font-medium text-slate-200 hover:text-[#F26522]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center gap-1.5 rounded bg-[#F26522] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Submit OEM RFQ
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}