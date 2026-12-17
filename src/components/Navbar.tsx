"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { href: "/work", label: "Exhibition" },
  { href: "/services", label: "Partnerships" },
  { href: "/about", label: "Studio" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-[#0B0B0B]/92 backdrop-blur-md border-b border-white/12 text-[#F4F0E8]"
          : "bg-transparent border-b border-white/10 text-[#F4F0E8]"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
        <Link
          href="/"
          className="flex items-baseline gap-3 transition-opacity hover:opacity-80"
        >
          <span className="font-serif text-2xl tracking-tight md:text-3xl">
            Maren Lind
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.22em] text-[#9A958C] sm:inline">
            Creator &amp; Studio
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs uppercase tracking-[0.18em] transition-colors hover:text-[#D4884E] ${
                  active ? "text-[#D4884E]" : "text-[#F4F0E8]/85"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border border-[#F4F0E8]/35 px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] text-[#F4F0E8] transition-colors hover:border-[#D4884E] hover:bg-[#D4884E] hover:text-[#0B0B0B]"
          >
            Book Sponsorship
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </nav>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center text-[#F4F0E8] md:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" strokeWidth={1.5} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/12 bg-[#0B0B0B] px-6 py-10 text-[#F4F0E8] md:hidden">
          <div className="flex flex-col gap-6">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-serif text-4xl tracking-tight transition-colors hover:text-[#D4884E]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-4 border-t border-white/12 pt-6 text-xs uppercase tracking-[0.18em] text-[#9A958C]">
              482K+ YouTube · partnerships@marenlind.example
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
