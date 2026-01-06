"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      className="fixed top-4 left-1/2 z-50 -translate-x-1/2 w-[95vw] max-w-2xl rounded-2xl border border-white/10 bg-black/50 backdrop-blur-md px-4 py-2 flex items-center justify-between shadow-lg"
      role="navigation"
      aria-label="Main navigation"
    >
      {/* Desktop Nav */}
      <div className="hidden md:flex flex-1 justify-center gap-6">
        {NAV_LINKS.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`transition-colors text-sm font-medium px-2 py-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950
              ${pathname === href ? "text-white" : "text-zinc-400 hover:text-white"}`}
            aria-current={pathname === href ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </div>

      {/* Mobile Hamburger */}
      <button
        className="md:hidden flex items-center justify-center p-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        aria-label="Open menu"
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((v) => !v)}
        type="button"
      >
        <Menu className="w-6 h-6 text-zinc-50" />
      </button>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2 w-11/12 max-w-xs rounded-xl border border-white/10 bg-black/80 backdrop-blur-md shadow-lg flex flex-col items-center py-4 gap-2 md:hidden animate-fade-in">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`w-full text-center transition-colors text-base font-medium px-3 py-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950
                ${pathname === href ? "text-white" : "text-zinc-400 hover:text-white"}`}
              aria-current={pathname === href ? "page" : undefined}
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </Link>
          ))}
        </div>
      )}

      {/* CTA: Download CV */}
      <div className="flex-1 flex justify-end">
        <a
          href="/cv.pdf"
          download
          className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 transition-colors"
        >
          Download CV
        </a>
      </div>
    </nav>
  );
}
