import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1A1D20] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="h-6 w-6 rounded-full border-2 border-[#F26522] flex items-center justify-center text-xs font-bold text-white">
              T
            </span>
            <span className="font-[family-name:var(--font-space)] text-lg font-bold text-white">
              talbros
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Talbros Automotive Components Ltd. — Engineering-led manufacturer of
            sealing solutions, forgings, chassis systems, and NVH components since 1956.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
            Navigation
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/company" className="hover:text-white">Company & Legacy</Link></li>
            <li><Link href="/products" className="hover:text-white">Products & Technologies</Link></li>
            <li><Link href="/divisions" className="hover:text-white">Divisions & Joint Ventures</Link></li>
            <li><Link href="/investors" className="hover:text-white">Investors Hub (SEBI Reg. 46)</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
            Business & Careers
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/contact" className="hover:text-white">Submit OEM RFQ</Link></li>
            <li><Link href="/contact?tab=supplier" className="hover:text-white">Supplier Registration</Link></li>
            <li><Link href="/careers" className="hover:text-white">Careers at Talbros</Link></li>
          </ul>
        </div>

        <div className="space-y-2 text-sm">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
            Registered Office
          </h3>
          <p className="text-slate-400 text-xs leading-relaxed">
            14/1, Mathura Road, Faridabad - 121003, Haryana, India
          </p>
          <p className="text-xs">
            Tel: <a href="tel:+911292251400" className="hover:text-white">+91-129-2251400</a>
          </p>
          <p className="text-xs">
            Email: <a href="mailto:talbros@talbros.com" className="text-[#F26522] hover:underline">talbros@talbros.com</a>
          </p>
        </div>
      </div>

      {/* Mandatory Assessment Disclaimer Bar */}
      <div className="bg-black/40 border-t border-slate-800 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>© 2026 Talbros Automotive Components Ltd. All rights reserved.</p>
          <p className="text-amber-400/90 font-medium text-center sm:text-right">
            Concept redesign by Amlan Jyoti Parida for Garage Collective assessment. Not the official website.
          </p>
        </div>
      </div>
    </footer>
  );
}