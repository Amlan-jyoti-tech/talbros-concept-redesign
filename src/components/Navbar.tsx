"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, ShieldCheck, Phone } from "lucide-react";

const NAV_LINKS = [
  { id: "home", href: "/", label: "Home" },
  { id: "company", href: "/company", label: "Company & Legacy" },
  { id: "products", href: "/products", label: "Products" },
  { id: "divisions", href: "/divisions", label: "Divisions & JVs" },
  { id: "investors", href: "/investors", label: "Investors" },
  { id: "careers", href: "/careers", label: "Careers" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="sticky top-0 z-50 shadow-lg">
      {/* Top Engineering & Statutory Bar */}
      <div className="bg-[#090A0D] text-slate-400 border-b border-white/10 text-[11px] font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-[#F26522]" aria-hidden="true" />
              Listed automotive components company
            </span>
            <span className="hidden md:inline text-slate-600">|</span>
            <span className="hidden md:inline">Faridabad, Haryana · Since 1956</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+911292251400" className="hidden sm:inline-flex items-center gap-1 hover:text-white">
              <Phone className="w-3 h-3 text-[#F26522]" aria-hidden="true" />
              +91-129-2251400
            </a>
            <Link href="/investors" className="text-[#F26522] hover:underline font-semibold">
              SEBI Reg. 46 Portal →
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-[#1c1f23]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" prefetch={false} className="flex items-center gap-3 group">
            <span className="rounded-full bg-slate-50 px-2 py-1.5">
              <Image
                src="/logo.png"
                width={144}
                height={50}
                alt="Talbros"
                className="block h-[50px] w-[144px]"
              />
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  prefetch={link.href === "/" ? false : undefined}
                  aria-current={active ? "page" : undefined}
                  className={`min-h-11 text-sm font-medium transition-colors ${
                    active
                      ? "logo-pill logo-pill-on-dark px-3 font-semibold"
                      : "inline-flex items-center text-slate-300 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="logo-pill logo-pill-on-dark min-h-11 gap-1.5 px-4 py-2 text-sm font-semibold"
            >
              Submit OEM RFQ
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="lg:hidden min-h-11 min-w-11 p-2 text-slate-300 hover:text-white"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            hidden={!open}
            className="lg:hidden border-t border-white/10 bg-[#25292e] px-4 py-4 space-y-2"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`min-h-11 py-3 text-sm font-medium ${
                  pathname === link.href
                    ? "logo-pill logo-pill-on-dark px-3"
                    : "block text-slate-200 hover:text-[#F26522]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="logo-pill logo-pill-on-dark mt-2 min-h-11 gap-1.5 px-4 py-2.5 text-sm font-semibold"
            >
              Submit OEM RFQ
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </nav>
      </div>
    </header>
  );
}